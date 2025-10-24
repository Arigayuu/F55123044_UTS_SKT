import { parentPort, workerData } from "worker_threads";
import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("geometry.proto");
const proto = grpc.loadPackageDefinition(packageDef);
const client = new proto.GeometryService(
    "localhost:50051",
    grpc.credentials.createInsecure()
);

const { bangun, parameter } = workerData;

function hitung() {
    switch (bangun) {
        case "persegi":
        client.HitungPersegi(parameter, callback);
        break;
        case "persegi_panjang":
        client.HitungPersegiPanjang(parameter, callback);
        break;
        case "segitiga":
        client.HitungSegitiga(parameter, callback);
        break;
        case "lingkaran":
        client.HitungLingkaran(parameter, callback);
        break;
        default:
        parentPort.postMessage("Bangun tidak dikenali!");
    }
}

function callback(err, response) {
    if (err) parentPort.postMessage(err.message);
    else parentPort.postMessage(response.luas);
}

hitung();