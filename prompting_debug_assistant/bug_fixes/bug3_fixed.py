def divide_numbers(a, b):
    if b == 0:
        raise ValueError("The divisor cannot be zero")

    result = a / b
    return result


def display_result(a, b):
    print("Dividing numbers...")

    result = divide_numbers(a, b)

    print("Result:", result)
    return result


number1 = 20
number2 = 5

result = display_result(number1, number2)

assert result == 4.0

try:
    divide_numbers(20, 0)
except ValueError:
    print("Zero division handled correctly")
