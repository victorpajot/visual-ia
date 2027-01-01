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

unseen = both(lambda i: shift(i, -1, 0)) + both(lambda i: shift(i, 0, -1)) + both(lambda i: shift(i, 1, 1)) + both(lambda i: darken(shift(i, 1, 0)))


# 2. The model of lesson 7: one feature (the brightness of the corners), one weight, one bias
def corners(image):
    return (image[1, 1] + image[1, 6] + image[6, 1] + image[6, 6]) / 4 / 10


features = np.array([corners(image) for image, _ in training])
labels = np.array([label for _, label in training])


def loss(weight, bias):
    errors = labels - (weight * features + bias)
    return np.mean(errors ** 2)


def right(weight, bias):
    answers = weight * features + bias >= 0.5
    return int(np.sum(answers == (labels == 1)))


# 3. The gradient: for each setting, by how much the loss changes when this setting goes up
def gradient(weight, bias):
    errors = labels - (weight * features + bias)
    return np.mean(-2 * errors * features), np.mean(-2 * errors)


# 4. By hand, from weight 1 and bias 0. First by trying: raise the weight by 0.1 and look at the loss
measured = (loss(1.1, 0) - loss(1, 0)) / 0.1
gradient_weight, gradient_bias = gradient(1, 0)
print("Loss at weight 1:", loss(1, 0), "  at weight 1.1:", loss(1.1, 0))
print("Slope measured by trying:", measured)
print("Gradient of the weight  :", gradient_weight, "  of the bias:", gradient_bias)

# 5. One step: each setting moves against its gradient, by learning rate x gradient
learning_rate = 0.5
weight = 1 - learning_rate * gradient_weight
bias = 0 - learning_rate * gradient_bias
print("After one step: weight", weight, "bias", bias, "loss", loss(weight, bias), "right", right(weight, bias), "/ 8")
by_hand = {"loss": loss(1, 0), "measured": measured, "gradient": [gradient_weight, gradient_bias], "weight": weight, "bias": bias, "after": loss(weight, bias), "right": right(weight, bias)}


# 6. Gradient descent: start from 0 and repeat the step
def descend(learning_rate, steps):
    weight, bias = 0.0, 0.0
    for _ in range(steps):
        gradient_weight, gradient_bias = gradient(weight, bias)
        weight = weight - learning_rate * gradient_weight
        bias = bias - learning_rate * gradient_bias
    return weight, bias


# 7. The same descent with four learning rates: too small, small, right, too large
descent = {}
for learning_rate in [0.01, 0.1, 0.5, 1]:
    first = [loss(*descend(learning_rate, steps)) for steps in [1, 2, 3, 5, 10]]
    print("learning rate", learning_rate, "  loss after 1, 2, 3, 5, 10 steps:", np.round(first, 4))
    descent[str(learning_rate)] = {"first": first}
    if learning_rate < 1:
        weight, bias = descend(learning_rate, 200)
        later = [loss(*descend(learning_rate, 50)), loss(weight, bias)]
        print("   after 50 and 200 steps:", np.round(later, 4), "  weight", round(weight, 4), "bias", round(bias, 4))
        descent[str(learning_rate)].update({"later": later, "weight": weight, "bias": bias, "right": right(weight, bias)})

# 8. The same descent with 64 weights, one per pixel, and a bias: no grid could try every setting
inputs = np.array([image.flatten() / 10 for image, _ in training])
unseen_inputs = np.array([image.flatten() / 10 for image, _ in unseen])
unseen_labels = np.array([label for _, label in unseen])
weights = np.zeros(64)
bias = 0.0
learning_rate = 0.05
pixel_loss = [np.mean((labels - (inputs @ weights + bias)) ** 2)]
for step in range(200):
    errors = labels - (inputs @ weights + bias)
    weights = weights - learning_rate * (-2 * errors @ inputs / len(labels))
    bias = bias - learning_rate * np.mean(-2 * errors)
    pixel_loss.append(np.mean((labels - (inputs @ weights + bias)) ** 2))
pixel_right = int(np.sum((inputs @ weights + bias >= 0.5) == (labels == 1)))
pixel_unseen = int(np.sum((unseen_inputs @ weights + bias >= 0.5) == (unseen_labels == 1)))
print("64 weights, 200 steps: loss", round(pixel_loss[0], 4), "->", round(pixel_loss[-1], 4))
print("Classified right:", pixel_right, "/ 8   on images never seen:", pixel_unseen, "/ 8")

results = {
    "by hand": by_hand,
    "descent": descent,
    "pixels": {"loss": [pixel_loss[k] for k in [0, 1, 10, 50, 100, 200]], "weights": weights, "bias": bias, "right": pixel_right, "unseen": pixel_unseen},
}
