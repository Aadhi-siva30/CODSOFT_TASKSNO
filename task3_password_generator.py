"""CodSoft Task 3: generate a random password."""

import secrets
import string


def make_password(length, complexity):
    groups = [string.ascii_lowercase]
    if complexity in {"2", "3"}:
        groups.append(string.ascii_uppercase)
    if complexity == "3":
        groups.extend((string.digits, "!@#$%^&*()-_=+[]{}?"))
    alphabet = "".join(groups)
    # Include at least one character from each selected group.
    password = [secrets.choice(group) for group in groups]
    password.extend(secrets.choice(alphabet) for _ in range(length - len(password)))
    secrets.SystemRandom().shuffle(password)
    return "".join(password)


def main():
    print("=== Password Generator ===\n1. Lowercase letters\n2. Lowercase and uppercase\n3. Letters, numbers, and symbols")
    try:
        length = int(input("Password length (minimum 4): "))
        complexity = input("Choose complexity (1-3): ").strip()
        minimum = {"1": 1, "2": 2, "3": 4}.get(complexity)
        if minimum is None or length < max(4, minimum):
            raise ValueError
    except ValueError:
        print("Enter a length of at least 4 and a complexity from 1 to 3.")
        return
    print("Your password:", make_password(length, complexity))


if __name__ == "__main__":
    main()
