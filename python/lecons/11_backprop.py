import numpy as np


def relu(values):
    return np.maximum(values, 0)


# 1. The smallest network: one input, one hidden neuron, one output. Every setting is written by hand
x, label = 2.0, 1.0
w, b = 0.5, 0.0  # hidden neuron: weight and bias
v, c = 1.0, 0.5  # output neuron: weight and bias


def forward_chain(x, w, b, v, c):
    # forward pass: each result is kept, the backward pass needs them
    total = w * x + b
    hidden = relu(total)
    output = v * hidden + c
    return total, hidden, output


def loss_chain(x, label, w, b, v, c):
    return (label - forward_chain(x, w, b, v, c)[2]) ** 2


def backward_chain(x, label, w, b, v, c):
    # backward pass: from the error back to each setting, one link of the chain at a time
    total, hidden, output = forward_chain(x, w, b, v, c)
    delta_output = -2 * (label - output)  # how the loss changes when the output goes up
    gradient_v = delta_output * hidden  # the output weight multiplies the hidden neuron
    gradient_c = delta_output
    delta_hidden = delta_output * v if total > 0 else 0.0  # through the output weight, then through ReLU
    gradient_w = delta_hidden * x  # the hidden weight multiplies the input
    gradient_b = delta_hidden
    return delta_output, delta_hidden, [gradient_w, gradient_b, gradient_v, gradient_c]


total, hidden, output = forward_chain(x, w, b, v, c)
delta_output, delta_hidden, gradients = backward_chain(x, label, w, b, v, c)
print("Forward : sum", total, " hidden", hidden, " output", output, " loss", (label - output) ** 2)
print("Backward: delta of the output", delta_output, " delta of the hidden neuron", delta_hidden)
print("Gradients of w, b, v, c:", gradients)

# 2. The same gradient of w, measured by trying as in lesson 8: raise w by 0.01 and look at the loss
measured = (loss_chain(x, label, w + 0.01, b, v, c) - loss_chain(x, label, w, b, v, c)) / 0.01
print("Gradient of w measured by trying:", measured)

# 3. One step of gradient descent on the four settings
learning_rate = 0.1
after = [setting - learning_rate * gradient for setting, gradient in zip([w, b, v, c], gradients)]
print("After one step: w, b, v, c =", after, " loss", loss_chain(x, label, *after))

# 4. The same network with an input of -2: the sum is negative, ReLU cuts, nothing goes back to w and b
cut_total, cut_hidden, cut_output = forward_chain(-2.0, w, b, v, c)
cut_delta_output, cut_delta_hidden, cut_gradients = backward_chain(-2.0, label, w, b, v, c)
print("Input -2: sum", cut_total, " hidden", cut_hidden, " gradients of w, b, v, c:", cut_gradients)

# 5. The XOR network of lesson 10: two inputs, two hidden neurons, one output. Nothing is written by hand
inputs = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
labels = np.array([0, 1, 1, 0], dtype=float)


def random_values(seed, count):
    # the tiny generator of lesson 9: the same seed always gives the same values, from 0 to 65536
    values = []
    for _ in range(count):
        seed = (seed * 75 + 74) % 65537
        values.append(seed)
    return np.array(values)


def start(draw):
    # six weights drawn between -0.5 and 0.5; the three biases start from 0
    values = random_values(draw * 97 + 110, 6) / 65537 - 0.5
    return values[:4].reshape(2, 2), np.zeros(2), values[4:], 0.0


def forward(network):
    hidden_weights, hidden_biases, output_weights, output_bias = network
    sums = inputs @ hidden_weights.T + hidden_biases
    hidden = relu(sums)
    return sums, hidden, hidden @ output_weights + output_bias


def loss(network):
    return np.mean((labels - forward(network)[2]) ** 2)


def backward(network):
    # the same backward pass as in part 1, for the four examples at once; the loss is a mean, hence the division
    hidden_weights, hidden_biases, output_weights, output_bias = network
    sums, hidden, outputs = forward(network)
    delta_output = -2 * (labels - outputs) / len(labels)
    delta_hidden = np.outer(delta_output, output_weights) * (sums > 0)
    return delta_hidden.T @ inputs, delta_hidden.sum(axis=0), delta_output @ hidden, delta_output.sum()


network = start(1)
computed = backward(network)
print("XOR, gradients of the hidden weights by backpropagation:", np.round(computed[0], 4).tolist())


# 6. The same nine gradients measured by trying: one more forward pass for each setting
def measure(network, step=0.0001):
    flat = np.concatenate([np.ravel(part) for part in network])
    slopes = []
    for k in range(len(flat)):
        moved = flat.copy()
        moved[k] += step
        tried = (moved[:4].reshape(2, 2), moved[4:6], moved[6:8], moved[8])
        slopes.append((loss(tried) - loss(network)) / step)
    return np.array(slopes)


measured_all = measure(network)
computed_all = np.concatenate([np.ravel(part) for part in computed])
print("Largest gap between the two:", np.max(np.abs(measured_all - computed_all)))

# 7. Training: the descent of lesson 8, with the gradients of backpropagation
marks = [0, 10, 50, 100, 200, 300]
path = []
for step in range(301):
    if step in marks:
        path.append(loss(network))
    if step < 300:
        network = tuple(setting - 0.1 * gradient for setting, gradient in zip(network, backward(network)))
print("XOR, loss:", np.round(path, 4), "  outputs:", np.round(forward(network)[2], 3).tolist())

# 8. Counting the passes for the network of lesson 10: 64 inputs, 2 hidden neurons, 1 output
settings = 2 * 64 + 2 + 2 + 1
print("Settings:", settings, "  passes per step by trying:", settings + 1, "  by backpropagation: 2")

results = {
    "chain": {"sum": total, "hidden": hidden, "output": output, "loss": (label - output) ** 2, "deltas": [delta_output, delta_hidden], "gradients": gradients, "measured": measured, "after": after, "loss after": loss_chain(x, label, *after)},
    "cut": {"sum": cut_total, "hidden": cut_hidden, "output": cut_output, "deltas": [cut_delta_output, cut_delta_hidden], "gradients": cut_gradients},
    "xor": {
        "start": np.concatenate([np.ravel(part) for part in start(1)]),
        "computed": computed_all,
        "measured": measured_all,
        "loss": path,
        "hidden weights": network[0],
        "hidden biases": network[1],
        "output weights": network[2],
        "output bias": network[3],
        "outputs": forward(network)[2],
    },
    "passes": {"settings": settings, "trying": settings + 1, "backpropagation": 2},
}
