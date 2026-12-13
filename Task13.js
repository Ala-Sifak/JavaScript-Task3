
let signal = "Green";
let emergencyVehicle = false;
let pedestrianCrossing = false;
let policeOverride = false;

let policeInstruction = "Stop";

if (policeOverride == true) {

    console.log("Follow Police Instruction:", policeInstruction);

}
else if (pedestrianCrossing == true) {

    console.log("Stop: Pedestrian Crossing Active");

}
else if (emergencyVehicle == true) {

    console.log("Give Priority to Emergency Vehicle");

}
else {

    switch (signal) {

        case "Red":
            console.log("Stop");
            break;

        case "Yellow":
            console.log("Prepare to Stop");
            break;

        case "Green":
            console.log("Move");
            break;

        default:
            console.log("Invalid Signal Colour");
    }
}
