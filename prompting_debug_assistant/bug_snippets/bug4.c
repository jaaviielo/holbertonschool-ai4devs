#include <stdio.h>

int main() {
    int numbers[5] = {10, 20, 30, 40, 50};

    int length = 5;

    printf("Array elements:\n");

    for (int i = 0; i <= length; i++) {
        printf("%d\n", numbers[i]);
    }

    return 0;
}
