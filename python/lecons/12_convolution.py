import numpy as np

# 1. A larger image: 16 x 16 pixels. Ball and Crate, the 8 x 8 images of the earlier lessons, are placed in it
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
SIZE = 16
MAP = SIZE - 2  # a 3 x 3 filter fits at 14 x 14 positions


def place(image, right, down):
    # the pixels of the image, divided by 10, on a black 16 x 16 image
    canvas = np.zeros((SIZE, SIZE))
    canvas[down : down + 8, right : right + 8] = image / 10
    return canvas


def relu(values):
    return np.maximum(values, 0)


# 2. A convolution: the same 3 x 3 filter at every position. Each result is a weighted sum of 9 pixels
def convolve(pixels, weights, bias):
    sums = np.zeros((MAP, MAP))
    for i in range(3):
        for j in range(3):
            sums = sums + weights[i][j] * pixels[i : i + MAP, j : j + MAP]
    return sums + bias


def strongest_of(feature_map):
    # max pooling over the whole map: the strongest answer, and the first position where it is found
    row, column = divmod(int(np.argmax(feature_map)), MAP)
    return row, column, feature_map[row, column]


# 3. A filter written by hand: it answers where dark pixels have light pixels on their right
edge = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])
centre_crate = place(crate, 4, 4)
moved_crate = place(crate, 6, 2)
centre_ball = place(ball, 4, 4)
hand = [strongest_of(relu(convolve(pixels, edge, 0))) for pixels in (centre_crate, moved_crate, centre_ball)]
row, column, edge_sum = hand[0]
patch = centre_crate[row : row + 3, column : column + 3]
print("Crate, patch at row", row, "column", column, ":", np.round(patch * 10).astype(int).tolist(), "  weighted sum:", round(edge_sum, 2))
print("Hand filter, strongest answer (row, column, value): Crate", hand[0], " Crate moved", hand[1], " Ball", hand[2])


# 4. The network: one filter, ReLU, max pooling, then one output. 9 + 1 + 1 + 1 = 12 settings
def forward(network, pixels):
    weights, bias, output_weight, output_bias = network
    feature_map = relu(convolve(pixels, weights, bias))
    row, column, strongest = strongest_of(feature_map)
    return row, column, strongest, output_weight * strongest + output_bias


def loss(network, examples):
    return sum((label - forward(network, pixels)[3]) ** 2 for pixels, label in examples) / len(examples)


def right(network, examples):
    return sum((forward(network, pixels)[3] >= 0.5) == (label == 1) for pixels, label in examples)


def backward(network, examples):
    # backpropagation, as in lesson 11. Max pooling sends the error signal back to the strongest position only
    weights, bias, output_weight, output_bias = network
    gradient_weights, gradient_bias, gradient_output_weight, gradient_output_bias = np.zeros((3, 3)), 0.0, 0.0, 0.0
    for pixels, label in examples:
        row, column, strongest, output = forward(network, pixels)
        delta_output = -2 * (label - output) / len(examples)
        gradient_output_weight += delta_output * strongest
        gradient_output_bias += delta_output
        if strongest > 0:
            delta_strongest = delta_output * output_weight
            gradient_weights = gradient_weights + delta_strongest * pixels[row : row + 3, column : column + 3]
            gradient_bias += delta_strongest
    return gradient_weights, gradient_bias, gradient_output_weight, gradient_output_bias


def random_values(seed, count):
    # the tiny generator of lesson 9: the same seed always gives the same values, from 0 to 65536
    values = []
    for _ in range(count):
        seed = (seed * 75 + 74) % 65537
        values.append(seed)
    return np.array(values)


def start(draw):
    # ten values between -0.5 and 0.5: the nine weights of the filter and the weight of the output
    values = random_values(draw * 97 + 1079, 10) / 65537 - 0.5
    return values[:9].reshape(3, 3), 0.0, values[9], 0.0


def train(draw, examples, steps=300, learning_rate=0.05, marks=()):
    network = start(draw)
    path = []
    for step in range(steps + 1):
        if step in marks:
            path.append(loss(network, examples))
        if step < steps:
            network = tuple(setting - learning_rate * gradient for setting, gradient in zip(network, backward(network, examples)))
    return network, path


def both(right_shift, down_shift):
    # Ball and Crate at the same place, each with its label: "is it Crate?"
    return [(place(ball, right_shift, down_shift), 0), (place(crate, right_shift, down_shift), 1)]


# 5. Training on four positions (8 images). Test on the 49 positions that keep two background pixels around the object
training = both(2, 2) + both(6, 2) + both(2, 6) + both(6, 6)
everywhere = [example for down_shift in range(1, 8) for right_shift in range(1, 8) for example in both(right_shift, down_shift)]
marks = [0, 10, 50, 100, 200, 300]
network, path = train(1, training, marks=marks)
print("Learned filter, loss:", np.round(path, 4))
print(np.round(network[0], 2))
print("   bias", round(network[1], 2), "  output weight", round(network[2], 2), "  output bias", round(network[3], 2))
seen = [forward(network, pixels) for pixels, _ in both(4, 4)]
print("   Ball :", seen[0][:2], "strongest", round(seen[0][2], 2), "output", round(seen[0][3], 2))
print("   Crate:", seen[1][:2], "strongest", round(seen[1][2], 2), "output", round(seen[1][3], 2))
print("   right:", right(network, training), "/ 8   at the 49 positions:", right(network, everywhere), "/ 98")

# 6. Other random starts: how many of the first ten draws classify the 8 training images?
good_draws = sum(right(train(draw, training)[0], training) == 8 for draw in range(1, 11))
print("Draws that classify the 8 images:", good_draws, "/ 10")


# 7. The network of lesson 10 on the same images: 2 hidden neurons, one weight per pixel
def as_arrays(examples):
    return np.array([pixels.flatten() for pixels, _ in examples]), np.array([label for _, label in examples], dtype=float)


def hidden_forward(hidden_network, inputs):
    hidden_weights, hidden_biases, output_weights, output_bias = hidden_network
    sums = inputs @ hidden_weights.T + hidden_biases
    hidden = relu(sums)
    return sums, hidden, hidden @ output_weights + output_bias


def hidden_train(draw, inputs, labels, steps=500, learning_rate=0.1):
    values = (random_values(draw * 97 + 1953, 2 * SIZE * SIZE + 2) / 65537 - 0.5) / 50
    hidden_network = values[: 2 * SIZE * SIZE].reshape(2, SIZE * SIZE), np.zeros(2), values[2 * SIZE * SIZE :], 0.0
    for _ in range(steps):
        sums, hidden, outputs = hidden_forward(hidden_network, inputs)
        from_output = -2 * (labels - outputs) / len(labels)
        from_hidden = np.outer(from_output, hidden_network[2]) * (sums > 0)
        gradients = from_hidden.T @ inputs, from_hidden.sum(axis=0), from_output @ hidden, from_output.sum()
        hidden_network = tuple(setting - learning_rate * gradient for setting, gradient in zip(hidden_network, gradients))
    return hidden_network


train_inputs, train_labels = as_arrays(training)
every_inputs, every_labels = as_arrays(everywhere)
hidden_network = hidden_train(1, train_inputs, train_labels)
hidden_loss = np.mean((train_labels - hidden_forward(hidden_network, train_inputs)[2]) ** 2)
hidden_right = int(np.sum((hidden_forward(hidden_network, train_inputs)[2] >= 0.5) == (train_labels == 1)))
hidden_every = int(np.sum((hidden_forward(hidden_network, every_inputs)[2] >= 0.5) == (every_labels == 1)))
print("Network of lesson 10: loss", round(hidden_loss, 4), "  right", hidden_right, "/ 8   at the 49 positions:", hidden_every, "/ 98")


# 8. Counting the settings: one weight per pixel for each hidden neuron, or one filter for the whole image
def hidden_settings(width, height):
    return 2 * width * height + 2 + 2 + 1


settings = {"filter": 9 + 1 + 1 + 1, "hidden 8": hidden_settings(8, 8), "hidden 16": hidden_settings(16, 16), "hidden 2K": hidden_settings(2048, 1080)}
print("Settings:", settings)

results = {
    "hand": {"sum": edge_sum, "strongest": [value for _, _, value in hand], "where": [[row, column] for row, column, _ in hand]},
    "start": {"filter": start(1)[0], "output weight": start(1)[2]},
    "loss": path,
    "filter": network[0],
    "bias": network[1],
    "output weight": network[2],
    "output bias": network[3],
    "strongest": [seen[0][2], seen[1][2]],
    "where": [list(seen[0][:2]), list(seen[1][:2])],
    "outputs": [seen[0][3], seen[1][3]],
    "right": {"training": right(network, training), "everywhere": right(network, everywhere)},
    "draws": good_draws,
    "hidden": {"loss": hidden_loss, "training": hidden_right, "everywhere": hidden_every},
    "settings": settings,
}
