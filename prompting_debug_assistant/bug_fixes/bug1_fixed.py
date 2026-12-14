def calculate_average(numbers):
    if len(numbers) == 0:
        return 0

    total = 0

    for number in numbers:
        total += number

    average = total / len(numbers)

    return average


numbers = [10, 20, 30]
result = calculate_average(numbers)

print(result)

assert result == 20.0
assert calculate_average([]) == 0
