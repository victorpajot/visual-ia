import numpy as np

# 1. The images and the eight examples of lesson 4: Ball and Crate, as they are, shifted, darkened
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

# 2. A photo: Ball or Crate, changed (as it is, shifted, darkened), plus grain on every pixel
def grain(seed):
    # a tiny generator of pseudo-random numbers: the same seed always gives the same grain, from -2 to 2
    values = []
    for _ in range(64):
        seed = (seed * 75 + 74) % 65537
        values.append(seed % 5 - 2)
    return np.array(values).reshape(8, 8)


def photo(image, seed):
    return np.clip(image + grain(seed), 0, 9)


changes = [lambda i: i, lambda i: shift(i, 1, 0), lambda i: shift(i, 0, 1), darken]


def photos(repeats, first):
    # Ball then Crate for each change, each photo with its own grain. Label 1 for Crate, 0 for Ball
    out, number = [], first
    for _ in range(repeats):
        for change in changes:
            for image, label in [(ball, 0), (crate, 1)]:
                number += 1
                out.append((photo(change(image), number * 97 + 13), label))
    return out


def arrays(examples):
    inputs = np.array([image.flatten() / 10 for image, _ in examples])
    labels = np.array([label for _, label in examples], dtype=float)
    return inputs, labels


# 3. Three sets of photos that share no photo: training, validation, test
training = photos(1, 0)
validation = photos(2, 1000)
test = photos(2, 2000)
train_inputs, train_labels = arrays(training)
validation_inputs, validation_labels = arrays(validation)
test_inputs, test_labels = arrays(test)


# 4. The model of lesson 8: 64 weights and a bias, set by gradient descent
def loss(weights, bias, inputs, labels):
    return np.mean((labels - (inputs @ weights + bias)) ** 2)


def right(weights, bias, inputs, labels):
    return int(np.sum((inputs @ weights + bias >= 0.5) == (labels == 1)))


def train(inputs, labels, steps, watch=None, learning_rate=0.05):
    weights, bias, watched = np.zeros(64), 0.0, []
    for _ in range(steps):
        errors = labels - (inputs @ weights + bias)
        weights = weights - learning_rate * (-2 * errors @ inputs / len(labels))
        bias = bias - learning_rate * np.mean(-2 * errors)
        if watch:
            watched.append(loss(weights, bias, *watch))
    return weights, bias, watched


# 5. Learning: the true labels. Memorising: the same photos with labels drawn by coin toss
weights, bias, _ = train(train_inputs, train_labels, 500)
learned = {
    "loss": loss(weights, bias, train_inputs, train_labels),
    "right": right(weights, bias, train_inputs, train_labels),
    "validation": right(weights, bias, validation_inputs, validation_labels),
}
print("True labels  : training loss", round(learned["loss"], 4), " right", learned["right"], "/ 8   validation", learned["validation"], "/ 16")

coin_labels = np.array([1, 0, 0, 1, 0, 1, 1, 0], dtype=float)
weights, bias, _ = train(train_inputs, coin_labels, 500)
memorised = {
    "loss": loss(weights, bias, train_inputs, coin_labels),
    "right": right(weights, bias, train_inputs, coin_labels),
    "validation": right(weights, bias, validation_inputs, validation_labels),
}
print("Random labels: training loss", round(memorised["loss"], 4), " right", memorised["right"], "/ 8   validation", memorised["validation"], "/ 16")

# 6. When to stop: sixteen photos, one of them with a wrong label (a Ball labelled Crate)
larger = photos(2, 10)
larger_inputs, larger_labels = arrays(larger)
larger_labels[8] = 1
weights, bias, watched = train(larger_inputs, larger_labels, 2000, watch=(validation_inputs, validation_labels))
stop = int(np.argmin(watched)) + 1
print("Validation loss is lowest after", stop, "steps:", round(watched[stop - 1], 4), "  after 2000 steps:", round(watched[-1], 4))
end = {"training": loss(weights, bias, larger_inputs, larger_labels), "validation": right(weights, bias, validation_inputs, validation_labels), "test": right(weights, bias, test_inputs, test_labels)}

# 7. The model kept is the one stopped at that step. The test set is used once, at the very end
weights, bias, _ = train(larger_inputs, larger_labels, stop)
kept = {"training": loss(weights, bias, larger_inputs, larger_labels), "validation": right(weights, bias, validation_inputs, validation_labels), "test": right(weights, bias, test_inputs, test_labels)}
print("Stopped at", stop, "steps: validation", kept["validation"], "/ 16   test", kept["test"], "/ 16")
print("After 2000 steps  : validation", end["validation"], "/ 16   test", end["test"], "/ 16")


# 8. A bias in the collection: every Crate was photographed dark, every Ball bright
def collection(shifts, first, dark_crate, dark_ball):
    out, number = [], first
    for right_shift, down_shift in shifts:
        for image, label, dark in [(ball, 0, dark_ball), (crate, 1, dark_crate)]:
            number += 1
            moved = shift(image, right_shift, down_shift)
            out.append((photo(darken(moved) if dark else moved, number * 97 + 13), label))
    return out


shifts = [(0, 0), (1, 0), (0, 1), (-1, 0), (0, -1), (1, 1), (-1, -1), (1, -1)]
biased_inputs, biased_labels = arrays(collection(shifts[:4], 0, True, False))
same_inputs, same_labels = arrays(collection(shifts, 500, True, False))
elsewhere_inputs, elsewhere_labels = arrays(collection(shifts, 900, False, True))
weights, bias, _ = train(biased_inputs, biased_labels, 500)
biased = {
    "right": right(weights, bias, biased_inputs, biased_labels),
    "validation": right(weights, bias, same_inputs, same_labels),
    "elsewhere": right(weights, bias, elsewhere_inputs, elsewhere_labels),
}
print("Biased collection: training", biased["right"], "/ 8   validation from the same collection", biased["validation"], "/ 16")
print("Photos from elsewhere (bright Crate, dark Ball):", biased["elsewhere"], "/ 16")

results = {
    "grain": grain(110),
    "learned": learned,
    "memorised": memorised,
    "stop": {"step": stop, "watched": [watched[k - 1] for k in [1, 10, 50, stop, 500, 2000]], "kept": kept, "end": end},
    "biased": biased,
}
