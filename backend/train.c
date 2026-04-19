#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX 100

// -------- STRUCTURES --------
typedef struct {
    int trainNo;
    char name[50];
    int seats;
} Train;

typedef struct {
    char username[50];
} User;

typedef struct {
    int trainNo;
    char username[50];
} Booking;

// -------- GLOBAL DATA --------
Train trains[MAX] = {
    {101, "Rajdhani", 2},
    {102, "Shatabdi", 1},
    {103, "Duronto", 0}
};

User users[MAX] = {
    {"user1"}, {"user2"}
};

Booking history[MAX];

int trainCount = 3;
int historyTop = -1;

// Queue (waiting list)
int queue[MAX];
int front = 0, rear = -1;

// -------- SORT (Bubble Sort) --------
void sortTrains() {
    for(int i=0;i<trainCount-1;i++){
        for(int j=0;j<trainCount-i-1;j++){
            if(trains[j].trainNo > trains[j+1].trainNo){
                Train temp = trains[j];
                trains[j] = trains[j+1];
                trains[j+1] = temp;
            }
        }
    }
}

// -------- BINARY SEARCH --------
int searchTrain(int key){
    int low=0, high=trainCount-1;
    while(low<=high){
        int mid=(low+high)/2;
        if(trains[mid].trainNo==key) return mid;
        else if(key<trains[mid].trainNo) high=mid-1;
        else low=mid+1;
    }
    return -1;
}

// -------- STACK (History) --------
void pushHistory(int trainNo, char username[]){
    historyTop++;
    history[historyTop].trainNo = trainNo;
    strcpy(history[historyTop].username, username);
}

// -------- QUEUE (Waiting List) --------
void enqueue(int trainNo){
    rear++;
    queue[rear] = trainNo;
}

// -------- PAYMENT --------
int payment(){
    // Always success (simulation)
    return 1;
}

// -------- BOOK FUNCTION --------
void bookTicket(int trainNo, char username[]){
    sortTrains();

    int idx = searchTrain(trainNo);

    if(idx == -1){
        printf("NOT_FOUND");
        return;
    }

    // Payment step
    if(payment() == 0){
        printf("PAYMENT_FAILED");
        return;
    }

    // Seat available
    if(trains[idx].seats > 0){
        trains[idx].seats--;
        pushHistory(trainNo, username);
        printf("BOOKED");
    } else {
        enqueue(trainNo);
        printf("WAITING");
    }
}

// -------- MAIN --------
int main(int argc, char *argv[]){
    if(argc < 3){
        printf("ERROR");
        return 0;
    }

    int trainNo = atoi(argv[1]);
    char username[50];
    strcpy(username, argv[2]);

    bookTicket(trainNo, username);

    return 0;
}