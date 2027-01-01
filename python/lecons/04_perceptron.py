import numpy as np


# 1. The neuron of the previous lesson
def neuron(inputs, weights, threshold):
    total = np.sum(inputs * weights)
    return 1 if total >= threshold else 0


# 2. The perceptron rule: at each error, correct the weights and the threshold
def train(examples, size):
    weights = np.zeros(size, dtype=int)
    threshold = 0
    corrections, passes = 0, 0
    while True:
        passes += 1
        errors = 0
        for inputs, label in examples:
            error = label - neuron(inputs, weights, threshold)
            if error != 0:
                weights = weights + error * inputs
                threshold = threshold - error
                errors += 1
        corrections += errors
        if errors == 0:  # a whole pass without error: training stops
            return weights, threshold, corrections, passes


def score(examples, weights, threshold):
    return sum(neuron(inputs, weights, threshold) == label for inputs, label in examples)


# 3. Two inputs: learn the OR, from its four examples
or_examples = [(np.array(pair), label) for pair, label in [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 1)]]
or_weights, or_threshold, or_corrections, or_passes = train(or_examples, size=2)
print("OR: weights", or_weights, "threshold", or_threshold, "after", or_corrections, "corrections")

# 4. The images: 8 x 8 pixels, from 0 (black) to 9 (white)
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


def both(change):
    # Ball and Crate after the same change, each with its label: "is it Crate?"
    return [(change(ball).flatten(), 0), (change(crate).flatten(), 1)]


# 5. Eight examples for training, eight images never shown during training
training = both(lambda i: i) + both(lambda i: shift(i, 1, 0)) + both(lambda i: shift(i, 0, 1)) + both(darken)
unseen = both(lambda i: shift(i, -1, 0)) + both(lambda i: shift(i, 0, -1)) + both(lambda i: shift(i, 1, 1)) + both(lambda i: darken(shift(i, 1, 0)))

weights, threshold, corrections, passes = train(training, size=64)
print("Images:", corrections, "corrections,", passes, "passes, threshold", threshold)
print(weights.reshape(8, 8))
print("Examples:", score(training, weights, threshold), "/ 8   never seen:", score(unseen, weights, threshold), "/ 8")

# 6. With two examples only, the weights fit these two images, not the others
few_weights, few_threshold, few_corrections, few_passes = train(training[:2], size=64)

results = {
    "or": {"weights": or_weights, "threshold": or_threshold, "corrections": or_corrections, "passes": or_passes},
    "images": {"weights": weights.reshape(8, 8), "threshold": threshold, "corrections": corrections, "passes": passes},
    "examples right": score(training, weights, threshold),
    "never seen right": score(unseen, weights, threshold),
    "two examples": {"corrections": few_corrections, "never seen right": score(unseen, few_weights, few_threshold)},
}
