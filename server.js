import grpc from "@grpc/grpc-js"
import protoLoader from "@grpc/proto-loader"

const packageDef = protoLoader.loadSync("geometry.proto");
const proto = grpc.loadPackageDefinition(packageDef);
const server = new grpc.Server();

server.addService(proto.GeometryService.service, {
    HitungPersegi: (call, callback) => {
        const { sisi } = call.request;
        const luas = sisi * sisi;
        callback(null, { luas });
    },
    HitungPersegiPanjang: (call, callback) => {
        const { panjang, lebar } = call.request;
        const luas = panjang * lebar;
        callback(null, {luas})
    },
    HitungSegitiga: (call, callback) => {
        const { alas, tinggi } = call.request;
        const luas = 0.5 * alas * tinggi;
        callback(null, { luas });
    },
    HitungLingkaran: (call, callback) => {
        const { jari_jari } = call.request;
        const luas = Math.PI * jari_jari * jari_jari;
        callback(null, { luas });
    },
});

server.bindAsync(
    "0.0.0.0:50051",
    grpc.ServerCredentials.createInsecure(),
    () => {
        console.log("gRPC server running on port 50051");
        server.start();
    }
);