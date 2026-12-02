"""CodSoft Task 4: play Rock-Paper-Scissors against the computer."""

import random

CHOICES = ("rock", "paper", "scissors")


def main():
    user_score = computer_score = 0
    print("=== Rock-Paper-Scissors ===")
    while True:
        user = input("Choose rock, paper, or scissors (or q to quit): ").strip().lower()
        if user == "q":
            break
        if user not in CHOICES:
            print("Please choose rock, paper, or scissors.")
            continue
        computer = random.choice(CHOICES)
        print(f"You: {user} | Computer: {computer}")
        if user == computer:
            print("It's a tie!")
        elif (user, computer) in {( "rock", "scissors"), ("scissors", "paper"), ("paper", "rock")}:
            user_score += 1
            print("You win this round!")
        else:
            computer_score += 1
            print("Computer wins this round.")
        print(f"Score — You {user_score}, Computer {computer_score}")
    print(f"Final score — You {user_score}, Computer {computer_score}. Thanks for playing!")


if __name__ == "__main__":
    main()
