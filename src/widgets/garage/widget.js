import credentialedProxyHandler from "utils/proxy/handlers/credentialed";

const widget = {
  api: "{url}/{endpoint}",
  proxyHandler: credentialedProxyHandler,

  mappings: {
    health: {
      endpoint: "v2/GetClusterHealth",
      validate: ["status", "storageNodes", "storageNodesUp"],
    },
    status: {
      endpoint: "v2/GetClusterStatus",
    },
    buckets: {
      endpoint: "v2/ListBuckets",
    },
  },
};

export default widget;
