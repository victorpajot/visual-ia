import numpy as np


# 1. A neuron: weigh each input, add up, compare with the threshold
def neuron(inputs, weights, threshold):
    total = np.sum(inputs * weights)
    return 1 if total >= threshold else 0


# 2. Two inputs worth 0 or 1, two equal weights: the threshold alone makes an AND or an OR
pairs = [(0, 0), (0, 1), (1, 0), (1, 1)]
gate_weights = np.array([1, 1])
and_outputs = [neuron(np.array(pair), gate_weights, threshold=2) for pair in pairs]
or_outputs = [neuron(np.array(pair), gate_weights, threshold=1) for pair in pairs]
print("AND:", and_outputs)
print("OR: ", or_outputs)

# 3. The images: 8 x 8 pixels, from 0 (black) to 9 (white)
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
empty = np.zeros((8, 8), dtype=int)
images = {"ball": ball, "crate": crate, "empty": empty}

# 4. "Is it Ball?": 64 weights chosen by hand, one per pixel
corner_rows, corner_columns = [1, 1, 6, 6], [1, 6, 1, 6]
ball_weights = np.zeros((8, 8), dtype=int)
ball_weights[4, 4] = 1  # a light center speaks for Ball
ball_weights[corner_rows, corner_columns] = -1  # a light corner speaks against it
BALL_THRESHOLD = 5

# 5. "Is it Crate?": the same computation, other weights
crate_weights = np.zeros((8, 8), dtype=int)
crate_weights[corner_rows, corner_columns] = 1
CRATE_THRESHOLD = 18

results = {
    "and": and_outputs,
    "or": or_outputs,
    "ball sums": {name: np.sum(image * ball_weights) for name, image in images.items()},
    "is it ball": {name: neuron(image, ball_weights, BALL_THRESHOLD) for name, image in images.items()},
    "crate sums": {name: np.sum(image * crate_weights) for name, image in images.items()},
    "is it crate": {name: neuron(image, crate_weights, CRATE_THRESHOLD) for name, image in images.items()},
}
for name in images:
    print(f"{name}: is it Ball? {results['is it ball'][name]}   is it Crate? {results['is it crate'][name]}")
