#include <stdio.h>
#include <assert.h>

int main() {
    int numbers[5] = {10, 20, 30, 40, 50};

    int length = 5;

    printf("Array elements:\n");

    for (int i = 0; i < length; i++) {
        printf("%d\n", numbers[i]);
    }

    assert(numbers[0] == 10);
    assert(numbers[4] == 50);

    printf("All tests passed!\n");

    return 0;
}
