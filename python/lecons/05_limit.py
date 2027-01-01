import itertools

import numpy as np


# 1. The neuron and the perceptron rule of the previous lessons, with a limit on the number of passes
def neuron(inputs, weights, threshold):
    total = np.sum(inputs * weights)
    return 1 if total >= threshold else 0


def train(examples, size, max_passes):
    weights = np.zeros(size, dtype=int)
    threshold = 0
    errors_per_pass = []
    for _ in range(max_passes):
        errors = 0
        for inputs, label in examples:
            error = label - neuron(inputs, weights, threshold)
            if error != 0:
                weights = weights + error * inputs
                threshold = threshold - error
                errors += 1
        errors_per_pass.append(errors)
        if errors == 0:  # a whole pass without error: training stops
            break
    return weights, threshold, errors_per_pass


def score(examples, weights, threshold):
    return sum(neuron(inputs, weights, threshold) == label for inputs, label in examples)


# 2. Two inputs, four examples: the OR, then the XOR (1 when exactly one input is 1)
pairs = [(0, 0), (0, 1), (1, 0), (1, 1)]
or_examples = [(np.array(pair), 1 if pair[0] or pair[1] else 0) for pair in pairs]
xor_examples = [(np.array(pair), 1 if pair[0] != pair[1] else 0) for pair in pairs]

# 3. The OR can be separated by a straight boundary: training stops
or_weights, or_threshold, or_errors = train(or_examples, size=2, max_passes=100)
print("OR : errors at each pass", or_errors)

# 4. The XOR cannot: after 100 passes, training has still not stopped
xor_weights, xor_threshold, xor_errors = train(xor_examples, size=2, max_passes=100)
print("XOR: errors at each pass", xor_errors[:6], "... and at pass 100:", xor_errors[-1])
print("XOR: weights", xor_weights, "threshold", xor_threshold, "right:", score(xor_examples, xor_weights, xor_threshold), "/ 4")

# 5. No setting does better: try every whole weight and threshold from -3 to 3
settings = list(itertools.product(range(-3, 4), repeat=3))
best_or = max(score(or_examples, np.array([a, b]), threshold) for a, b, threshold in settings)
best_xor = max(score(xor_examples, np.array([a, b]), threshold) for a, b, threshold in settings)
print(len(settings), "settings tried. Best on the OR:", best_or, "/ 4   best on the XOR:", best_xor, "/ 4")

# 6. The images: Ball and Crate, then the same two images inverted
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


def invert(image):
    return 9 - image


# "Is it Crate?": the label is 1 for Crate, 0 for Ball, inverted or not
examples = [(ball.flatten(), 0), (crate.flatten(), 1), (invert(ball).flatten(), 0), (invert(crate).flatten(), 1)]
weights, threshold, errors = train(examples, size=64, max_passes=100)
print("Images: errors at each pass", errors[:6], "... and at pass 100:", errors[-1])
print("Images: right:", score(examples, weights, threshold), "/ 4   weights all back at 0:", bool(np.all(weights == 0)))

results = {
    "or errors": or_errors,
    "xor": {"errors": xor_errors[:6], "last errors": xor_errors[-1], "weights": xor_weights, "threshold": xor_threshold, "right": score(xor_examples, xor_weights, xor_threshold)},
    "settings": len(settings),
    "best or": best_or,
    "best xor": best_xor,
    "images": {"errors": errors[:6], "last errors": errors[-1], "weights": weights.reshape(8, 8), "threshold": threshold, "right": score(examples, weights, threshold)},
}
