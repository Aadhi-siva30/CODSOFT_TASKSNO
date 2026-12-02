"""CodSoft Task 2: a basic command-line calculator."""


def main():
    print("=== Calculator ===")
    try:
        first = float(input("First number: "))
        operator = input("Operation (+, -, *, /): ").strip()
        second = float(input("Second number: "))
    except ValueError:
        print("Please enter valid numbers.")
        return

    if operator == "+":
        result = first + second
    elif operator == "-":
        result = first - second
    elif operator == "*":
        result = first * second
    elif operator == "/":
        if second == 0:
            print("Cannot divide by zero.")
            return
        result = first / second
    else:
        print("Unknown operation. Choose +, -, *, or /.")
        return

    print(f"Result: {result:g}")


if __name__ == "__main__":
    main()
