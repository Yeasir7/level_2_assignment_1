2/ ekta object er sokol key ke string literal hisebe ber kore ane ebon se gulo union hisbe rekhe new ekta type create kore

for example: 

type myVehicles = {
    car : string;
    bike : string;
    auto : string
}

type usingKeyOfOperator = keyof myVehicles
// output : car | bike | auto



4/ enums k amra type ebong value, dui khetrei bebohar korte pari. 

for example:

enum UserRoll {
    Admin = "Admin",
    Editor = "Editor",
    Viewer = "Viewer,
}

another example: 

enum StatusCode {
    ok = 200,
    BadReq = 400,
    NotFound = 404,
}