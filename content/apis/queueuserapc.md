---
id: "QueueUserAPC"
name: "QueueUserAPC"
category: "thread"
description: "Adds a user-mode asynchronous procedure call (APC) to the APC queue of the specified thread."
docs: "https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-queueuserapc"
---

## Function prototype

```cpp
DWORD QueueUserAPC(
    PAPCFUNC pfnAPC,
    HANDLE hThread,
    ULONG_PTR dwData
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `PAPCFUNC` | `pfnAPC` | Address of the user-mode APC callback routine. |
| `HANDLE` | `hThread` | Handle to the thread whose APC queue receives the callback. |
| `ULONG_PTR` | `dwData` | Application-defined value passed to the APC callback. |

## Structures and related types

PAPCFUNC is a callback type rather than a data structure. Its routine receives the ULONG_PTR value supplied as dwData. The target thread must enter an alertable wait for a user-mode APC to run.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

VOID CALLBACK ApcRoutine(ULONG_PTR value) {
    std::cout << "APC value: " << value << '\n';
}

DWORD WINAPI AlertableWorker(LPVOID) {
    SleepEx(INFINITE, TRUE);
    return 0;
}

int main() {
    HANDLE thread = CreateThread(nullptr, 0, AlertableWorker, nullptr, 0, nullptr);
    if (!thread) return 1;

    if (QueueUserAPC(ApcRoutine, thread, 123) == 0) {
        std::cerr << "QueueUserAPC failed: " << GetLastError() << '\n';
        CloseHandle(thread);
        return 1;
    }
    WaitForSingleObject(thread, INFINITE);
    CloseHandle(thread);
    return 0;
}
```

## Notes and behaviour

Queuing an APC and its execution are separate events. A user-mode APC is normally delivered when the target thread enters an alertable wait state.

## Official documentation

[Microsoft Learn — QueueUserAPC](https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-queueuserapc)
