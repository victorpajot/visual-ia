import numpy as np

# 1. The images: 8 x 8 pixels, from 0 (black) to 9 (white)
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

# 2. The facts: two pixels, each compared with a threshold
THRESHOLD = 4


def read_facts(image):
    corner = "light" if image[1, 1] > THRESHOLD else "dark"
    center = "light" if image[4, 4] > THRESHOLD else "dark"
    return {f"corner is {corner}", f"center is {center}"}


# 3. The rules, written by a human: conditions, then a conclusion
RULES = [
    ({"center is light"}, "object"),
    ({"object", "corner is dark"}, "ball"),
    ({"object", "corner is light"}, "crate"),
]


# 4. The inference engine: apply the rules until no new fact appears
def infer(facts):
    facts = set(facts)
    new_fact = True
    while new_fact:
        new_fact = False
        for conditions, conclusion in RULES:
            if conditions <= facts and conclusion not in facts:
                facts.add(conclusion)
                new_fact = True
    return facts


def recognize(image):
    facts = infer(read_facts(image))
    for name in ("ball", "crate"):
        if name in facts:
            return name
    return "no answer"


# 5. The images the author had in mind, then three they had not
images = {
    "ball": ball,
    "crate": crate,
    "empty": np.zeros((8, 8), dtype=int),
    "shifted crate": np.roll(crate, (1, 1), axis=(0, 1)),
    "inverted crate": 9 - crate,
    "darker crate": crate // 2,
}
results = {name: recognize(image) for name, image in images.items()}

for name, answer in results.items():
    print(f"{name}: {answer}")
