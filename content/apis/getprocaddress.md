---
id: "GetProcAddress"
name: "GetProcAddress"
category: "module"
description: "Retrieves the address of an exported function or variable from a specified module."
docs: "https://learn.microsoft.com/windows/win32/api/libloaderapi/nf-libloaderapi-getprocaddress"
---

## Function prototype

```cpp
FARPROC GetProcAddress(
    HMODULE hModule,
    LPCSTR lpProcName
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `HMODULE` | `hModule` | Handle to the loaded module containing the exported symbol. |
| `LPCSTR` | `lpProcName` | Name or ordinal of the exported procedure to locate. |

## Structures and related types

This prototype does not expose a dedicated application-defined structure parameter. Its handles, pointer types, flags and callback types are still part of the API contract. Verify required access rights, pointer validity, buffer sizing and object lifetime against the Microsoft documentation.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    HMODULE module = GetModuleHandleW(L"kernel32.dll");
    if (!module) return 1;

    using GetCurrentProcessIdFn = DWORD (WINAPI*)();
    auto function = reinterpret_cast<GetCurrentProcessIdFn>(
        GetProcAddress(module, "GetCurrentProcessId"));
    if (!function) {
        std::cerr << "GetProcAddress failed: " << GetLastError() << '\n';
        return 1;
    }
    std::cout << function() << '\n';
    return 0;
}
```

## Notes and behaviour

The module must be loaded in the calling process. The returned FARPROC should be converted to the correct function-pointer type before calling.

## Official documentation

[Microsoft Learn — GetProcAddress](https://learn.microsoft.com/windows/win32/api/libloaderapi/nf-libloaderapi-getprocaddress)
