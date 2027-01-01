import numpy as np


# 1. The neuron and the perceptron rule of the previous lessons, with a limit on the number of passes
def neuron(inputs, weights, threshold):
    total = np.sum(inputs * weights)
    return 1 if total >= threshold else 0


def train(examples, size, max_passes=100):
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


# 2. The XOR, described by its two inputs: training does not stop (previous lesson)
pairs = [(0, 0), (0, 1), (1, 0), (1, 1)]
xor_labels = [1 if a != b else 0 for a, b in pairs]
two_inputs = [(np.array([a, b]), label) for (a, b), label in zip(pairs, xor_labels)]
_, _, errors_two = train(two_inputs, size=2)
print("XOR, two inputs  : errors at each pass", errors_two[:6], "... and at pass 100:", errors_two[-1])

# 3. The same examples with one more feature, written by hand: "both", 1 when the two inputs are 1
three_inputs = [(np.array([a, b, a * b]), label) for (a, b), label in zip(pairs, xor_labels)]
weights_three, threshold_three, errors_three = train(three_inputs, size=3)
print("XOR, three inputs: errors at each pass", errors_three)
print("XOR, three inputs: weights", weights_three, "threshold", threshold_three, "right:", score(three_inputs, weights_three, threshold_three), "/ 4")

# 4. The images: Ball and Crate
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


# 5. The eight examples and the eight unseen images of lesson 4, each one also inverted: 16 and 16
training = with_inverted(both(lambda i: i) + both(lambda i: shift(i, 1, 0)) + both(lambda i: shift(i, 0, 1)) + both(darken))
unseen = with_inverted(both(lambda i: shift(i, -1, 0)) + both(lambda i: shift(i, 0, -1)) + both(lambda i: shift(i, 1, 1)) + both(lambda i: darken(shift(i, 1, 0))))


# 6. Two representations of the same image: 64 features each
def pixels(image):
    # the value of each pixel
    return image.flatten()


def gap(image):
    # the gap between each pixel and the background, read on the top-left pixel
    return np.abs(image - image[0, 0]).flatten()


def learn(describe):
    # Same perceptron, same examples, same labels: only the description changes
    examples = [(describe(image), label) for image, label in training]
    weights, threshold, errors = train(examples, size=64)
    never_seen = [(describe(image), label) for image, label in unseen]
    return weights, threshold, errors, score(examples, weights, threshold), score(never_seen, weights, threshold)


# 7. With the value of each pixel, training does not stop
weights_p, threshold_p, errors_p, right_p, unseen_p = learn(pixels)
print("Pixels: errors at each pass", errors_p[:6], "... and at pass 100:", errors_p[-1])
print("Pixels: examples", right_p, "/ 16   never seen:", unseen_p, "/ 16")

# 8. With the gap to the background, it stops at the second pass
weights_g, threshold_g, errors_g, right_g, unseen_g = learn(gap)
print("Gap   : errors at each pass", errors_g)
print("Gap   : examples", right_g, "/ 16   never seen:", unseen_g, "/ 16")
print(weights_g.reshape(8, 8))

# 9. The limit: one light pixel in the corner, and the background is read wrong
spot_ball = ball.copy()
spot_ball[0, 0] = 9
spot_crate = crate.copy()
spot_crate[0, 0] = 9
answers = [neuron(gap(image), weights_g, threshold_g) for image in (spot_ball, spot_crate)]
print("Light pixel in the corner: Ball is read as", "Crate" if answers[0] else "Ball", "and Crate as", "Crate" if answers[1] else "Ball")

results = {
    "xor two": {"errors": errors_two[:6], "last errors": errors_two[-1]},
    "xor three": {"errors": errors_three, "weights": weights_three, "threshold": threshold_three, "right": score(three_inputs, weights_three, threshold_three)},
    "pixels": {"errors": errors_p[:6], "last errors": errors_p[-1], "passes": len(errors_p), "right": right_p, "unseen": unseen_p},
    "gap": {"errors": errors_g, "weights": weights_g.reshape(8, 8), "threshold": threshold_g, "right": right_g, "unseen": unseen_g},
    "spot": answers,
}
