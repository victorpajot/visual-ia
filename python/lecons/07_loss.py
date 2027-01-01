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


def both(change):
    # Ball and Crate after the same change, each with its label: "is it Crate?"
    return [(change(ball), 0), (change(crate), 1)]


training = both(lambda i: i) + both(lambda i: shift(i, 1, 0)) + both(lambda i: shift(i, 0, 1)) + both(darken)


# 2. One feature, written by hand: the mean of the four corners of the square, each pixel divided by 10
def corners(image):
    return (image[1, 1] + image[1, 6] + image[6, 1] + image[6, 6]) / 4 / 10


features = np.array([corners(image) for image, _ in training])
labels = np.array([label for _, label in training])
print("Features:", features)
print("Labels  :", labels)


# 3. The model: one weight, one bias. Its output is a number, no longer just 0 or 1
def output(weight, bias):
    return weight * features + bias


# 4. The loss: the mean of the squared errors, over all the examples
def loss(weight, bias):
    errors = labels - output(weight, bias)
    return np.mean(errors ** 2)


# 5. To classify, the model answers Crate when its output reaches 0.5, halfway between the two labels
def right(weight, bias):
    answers = output(weight, bias) >= 0.5
    return int(np.sum(answers == (labels == 1)))


# 6. By hand, with weight 1 and bias 0: the output is the feature itself
outputs = output(1, 0)
errors = labels - outputs
print("Outputs :", outputs)
print("Errors  :", errors)
print("Squares :", errors ** 2)
print("Loss    :", loss(1, 0), "  classified right:", right(1, 0), "/ 8")

# 7. The weight goes from 1 to 2: the count of right answers stays flat, the loss keeps moving
weights = [k / 10 for k in range(10, 21)]
sweep_right = [right(weight, 0) for weight in weights]
sweep_loss = [loss(weight, 0) for weight in weights]
for weight, count, value in zip(weights, sweep_right, sweep_loss):
    print("weight", weight, "  right:", count, "/ 8   loss:", round(value, 4))

# 8. Every weight from 0 to 3 and every bias from -1 to 1, in steps of 0.1: the lowest loss
grid = [(loss(w / 10, b / 10), w / 10, b / 10) for w in range(0, 31) for b in range(-10, 11)]
best_loss, best_weight, best_bias = min(grid)
print("Lowest loss:", round(best_loss, 4), "with weight", best_weight, "and bias", best_bias)

results = {
    "features": features,
    "by hand": {"outputs": outputs, "errors": errors, "loss": loss(1, 0), "right": right(1, 0)},
    "sweep": {"right": sweep_right, "loss": sweep_loss},
    "best": {"loss": best_loss, "weight": best_weight, "bias": best_bias, "right": right(best_weight, best_bias)},
}
