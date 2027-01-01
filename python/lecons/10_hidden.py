import numpy as np


# 1. The activation function: ReLU keeps a positive value and replaces a negative one by 0
def relu(values):
    return np.maximum(values, 0)


# 2. The XOR of lesson 5, with two hidden neurons. Their weights are written by hand
pairs = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
xor_labels = np.array([0, 1, 1, 0])
hand_hidden_weights = np.array([[1, -1], [-1, 1]])  # one row per hidden neuron, one weight per input
hand_hidden_biases = np.array([0, 0])
hand_output_weights = np.array([1, 1])  # one weight per hidden neuron
hand_output_bias = 0

sums = pairs @ hand_hidden_weights.T + hand_hidden_biases
hidden = relu(sums)
outputs = hidden @ hand_output_weights + hand_output_bias
print("XOR, sums of the hidden neurons:", sums.tolist())
print("XOR, hidden layer after ReLU   :", hidden.tolist())
print("XOR, outputs:", outputs.tolist(), "  labels:", xor_labels.tolist())

# 3. The same network without ReLU: the two layers are worth one weighted sum, with these weights
without = sums @ hand_output_weights + hand_output_bias
merged = hand_output_weights @ hand_hidden_weights
print("Without ReLU, outputs:", without.tolist(), "  the single weighted sum has weights", merged.tolist())

# 4. The sixteen examples of lesson 6: Ball and Crate, as they are, shifted, darkened, and the same inverted
ball = np.array([
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 5, 9, 9, 5, 0, 0],
    [0, 5, 9, 9, 9, 9, 5, 0],
    [0, 9, 9, 9, 9, 9, 9, 0],
    [0, 9, 9, 9, 9, 9, 9, 0],
    [0, 5, 9, 9, 9, 9, 5, 0],
    [0, 0, 5, 9, 9, 5, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
])
crate = np.zeros((8, 8), dtype=int)
crate[1:7, 1:7] = 9


def shift(image, right, down):
    return np.roll(image, (down, right), axis=(0, 1))


def darken(image):
    return image // 2


def invert(image):
    return 9 - image


def both(change):
    # Ball and Crate after the same change, each with its label: "is it Crate?"
    return [(change(ball), 0), (change(crate), 1)]


def with_inverted(images):
    return images + [(invert(image), label) for image, label in images]


def arrays(examples):
    inputs = np.array([image.flatten() / 10 for image, _ in examples])
    labels = np.array([label for _, label in examples], dtype=float)
    return inputs, labels


training = with_inverted(both(lambda i: i) + both(lambda i: shift(i, 1, 0)) + both(lambda i: shift(i, 0, 1)) + both(darken))
# the sixteen images never seen of lesson 6: the same objects, shifted in other directions
moved = with_inverted(both(lambda i: shift(i, -1, 0)) + both(lambda i: shift(i, 0, -1)) + both(lambda i: shift(i, 1, 1)) + both(lambda i: darken(shift(i, 1, 0))))


def random_values(seed, count):
    # a tiny generator of pseudo-random numbers: the same seed always gives the same values, from 0 to 65536
    values = []
    for _ in range(count):
        seed = (seed * 75 + 74) % 65537
        values.append(seed)
    return np.array(values)


def photos(repeats, first):
    # the photos of lesson 9: the first four changes, with grain on every pixel. Here, each one also inverted
    out, number = [], first
    for _ in range(repeats):
        for change in [lambda i: i, lambda i: shift(i, 1, 0), lambda i: shift(i, 0, 1), darken]:
            for image, label in both(change):
                number += 1
                grain = random_values(number * 97 + 13, 64).reshape(8, 8) % 5 - 2
                out.append((np.clip(image + grain, 0, 9), label))
    return with_inverted(out)


train_inputs, train_labels = arrays(training)
moved_inputs, moved_labels = arrays(moved)
test_inputs, test_labels = arrays(photos(2, 2000))

# 5. A single neuron, the model of lesson 8: 64 weights and a bias, set by gradient descent
weights, bias = np.zeros(64), 0.0
for _ in range(500):
    errors = train_labels - (train_inputs @ weights + bias)
    weights = weights - 0.05 * (-2 * errors @ train_inputs / len(train_labels))
    bias = bias - 0.05 * np.mean(-2 * errors)
single_loss = np.mean((train_labels - (train_inputs @ weights + bias)) ** 2)
single_right = int(np.sum((train_inputs @ weights + bias >= 0.5) == (train_labels == 1)))
single_test = int(np.sum((test_inputs @ weights + bias >= 0.5) == (test_labels == 1)))
print("One neuron : loss", round(single_loss, 4), " right", single_right, "/ 16   test", single_test, "/ 32")


# 6. A network with one hidden layer: each hidden neuron has 64 weights and a bias, then ReLU
def forward(network, inputs):
    hidden_weights, hidden_biases, output_weights, output_bias = network
    sums = inputs @ hidden_weights.T + hidden_biases
    hidden = relu(sums)
    return sums, hidden, hidden @ output_weights + output_bias


def loss(network, inputs, labels):
    return np.mean((labels - forward(network, inputs)[2]) ** 2)


def right(network, inputs, labels):
    return int(np.sum((forward(network, inputs)[2] >= 0.5) == (labels == 1)))


def start(neurons, draw):
    # the weights start from small random values, between -0.01 and 0.01; the biases start from 0
    values = (random_values(draw * 97 + 1953, neurons * 64 + neurons) / 65537 - 0.5) / 50
    return values[: neurons * 64].reshape(neurons, 64), np.zeros(neurons), values[neurons * 64 :], 0.0


def gradients(network, inputs, labels):
    # the gradient of every weight and bias. Lesson 11 explains where these lines come from
    hidden_weights, hidden_biases, output_weights, output_bias = network
    sums, hidden, outputs = forward(network, inputs)
    from_output = -2 * (labels - outputs) / len(labels)
    from_hidden = np.outer(from_output, output_weights) * (sums > 0)
    return from_hidden.T @ inputs, from_hidden.sum(axis=0), from_output @ hidden, from_output.sum()


def train(neurons, draw, steps=500, learning_rate=0.1, marks=()):
    network = start(neurons, draw)
    path = []
    for step in range(steps + 1):
        if step in marks:
            path.append(loss(network, train_inputs, train_labels))
        if step < steps:
            network = tuple(setting - learning_rate * gradient for setting, gradient in zip(network, gradients(network, train_inputs, train_labels)))
    return network, path


# 7. Two hidden neurons: the same gradient descent, now on 133 settings
marks = [0, 10, 100, 200, 300, 400, 500]
network, path = train(2, 1, marks=marks)
print("Two hidden neurons: loss", np.round(path, 4))
print("   right", right(network, train_inputs, train_labels), "/ 16   test", right(network, test_inputs, test_labels), "/ 32   shifted otherwise", right(network, moved_inputs, moved_labels), "/ 16")

# 8. What the hidden layer found: its values for Ball, Crate and the same images inverted
first_four = train_inputs[[0, 1, 8, 9]]
_, hidden_four, outputs_four = forward(network, first_four)
print("Hidden layer, Ball / Crate / Ball inverted / Crate inverted:", np.round(hidden_four, 2).tolist())

# 9. Another random start, same network, same examples: the descent stops higher
stuck, stuck_path = train(2, 3, marks=marks)
print("Another start: loss", np.round(stuck_path, 4), "  right", right(stuck, train_inputs, train_labels), "/ 16")

results = {
    "xor": {"sums": sums, "hidden": hidden, "outputs": outputs, "without": without, "merged": merged},
    "single": {"loss": single_loss, "right": single_right, "test": single_test},
    "network": {
        "loss": path,
        "hidden weights": network[0],
        "hidden biases": network[1],
        "output weights": network[2],
        "output bias": network[3],
        "right": right(network, train_inputs, train_labels),
        "test": right(network, test_inputs, test_labels),
        "moved": right(network, moved_inputs, moved_labels),
        "hidden": hidden_four,
        "outputs": outputs_four,
    },
    "stuck": {"loss": stuck_path, "right": right(stuck, train_inputs, train_labels), "test": right(stuck, test_inputs, test_labels)},
}
