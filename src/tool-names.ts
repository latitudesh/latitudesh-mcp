// Auto-generated at build time
export const toolNames: Array<{ name: string; description: string }>= [
  {
    "name": "api-keys-list",
    "description": "List API keys\n\nReturns a list of all API keys.\n"
  },
  {
    "name": "api-keys-create",
    "description": "Create API key\n\nCreate a new API Key that is tied to the current user account. The created API key is only listed ONCE upon creation. It can however be regenerated or deleted.\n"
  },
  {
    "name": "api-keys-update",
    "description": "Rotate API key\n\nRotate an existing API Key, generating a new token. This invalidates the previous key.\nUse PATCH to update settings without rotating the token.\n"
  },
  {
    "name": "api-keys-delete",
    "description": "Delete API key\n\nDelete an existing API Key. Once deleted, the API Key can no longer be used to access the API.\n"
  },
  {
    "name": "api-keys-update-api-key",
    "description": "Update API key settings\n\nUpdate API Key settings (name, read_only, allowed_ips) without rotating the token.\nUse PUT to rotate the token.\n"
  },
  {
    "name": "inference-get-inference-models",
    "description": "List available inference models\n\nLists the inference models available through the inference gateway. The id is the canonical model ID — send it verbatim as the \"model\" value in inference requests. Only enabled models are returned; availability is global unless a model is explicitly scoped by region.\n"
  },
  {
    "name": "inference-get-inference-api-keys",
    "description": "List inference API keys\n\nLists the project's active inference API keys. The full token is never returned here — only its last characters.\n"
  },
  {
    "name": "inference-post-inference-api-key",
    "description": "Create an inference API key\n\nCreates an inference API key for the project. The full token is returned ONLY in this response — store it securely.\nAll active keys for the project can authenticate at the inference control plane. Synchronization is asynchronous: sync_status confirms that the refresh receiver observed the key; it does not acknowledge every region.\n"
  },
  {
    "name": "inference-delete-inference-api-key",
    "description": "Revoke an inference API key\n\nRevokes the inference API key and immediately removes it from active listings while retaining its audit record.\nControl-plane removal is asynchronous. Other active keys remain valid. The key stops authorizing new requests after the control plane refreshes or its identity snapshot expires. Revoking an already revoked key succeeds.\n"
  },
  {
    "name": "inference-get-inference-usage",
    "description": "Get inference usage for a project\n\nReturns the project's inference requests, tokens and estimated cost for the window, per model and as a time series. The estimate uses current model prices and charges cached input tokens at the cached input price.\n"
  },
  {
    "name": "inference-get-inference-endpoints",
    "description": "List dedicated inference endpoints\n\n**Beta.** Lists the project's dedicated endpoints, newest first. Deleted endpoints aren't listed.\n"
  },
  {
    "name": "inference-post-inference-endpoint",
    "description": "Order a dedicated inference endpoint\n\n**Beta.** Orders a dedicated endpoint that runs a catalog model on GPUs reserved for the project. The endpoint starts as `provisioning` and becomes `running` once its replicas are ready. Call it by sending its `name` as `model` with one of the project's inference API keys.\n"
  },
  {
    "name": "inference-get-inference-endpoint",
    "description": "Retrieve a dedicated inference endpoint\n\n**Beta.** Returns one dedicated endpoint. `status` and `replicas.ready` follow the replicas running on the GPUs.\n"
  },
  {
    "name": "inference-delete-inference-endpoint",
    "description": "Delete a dedicated inference endpoint\n\n**Beta.** Deletes the endpoint. It is gone from every listing at once, its name is never reused, and its replicas stop in the background.\n"
  },
  {
    "name": "inference-patch-inference-endpoint",
    "description": "Scale a dedicated inference endpoint\n\n**Beta.** Changes how many replicas the endpoint runs; nothing else about an endpoint can change. The status stays as it is while new replicas load, and `replicas.ready` catches up with `replicas.desired`. A `failed` endpoint can't be scaled: delete it and order a new one.\n"
  },
  {
    "name": "baselines-preview-get-baselines",
    "description": "List baselines\n\n**Preview.** Available to teams with the `baselines_api` feature flag. The shape of this\nendpoint may change before general availability.\n\nList all baselines in the team. A baseline records the configuration you expect your\nservers to be delivered with — plan, SSH keys, user data, disk layout and BIOS settings.\n"
  },
  {
    "name": "baselines-preview-create-baseline",
    "description": "Create baseline\n\n**Preview.** Available to teams with the `baselines_api` feature flag.\n\nCreate a baseline in the team. A baseline can target all servers, a custom set (when the\nplan is not yet known), or one or more specific platforms. When it targets platforms, the\ndisk layout is validated by the same rules a deploy applies — against the smallest of the\nselected platforms — so a baseline that saves here can be dispatched verbatim.\n"
  },
  {
    "name": "baselines-preview-get-baseline",
    "description": "Retrieve baseline\n\n**Preview.** Available to teams with the `baselines_api` feature flag.\n\nRetrieve a single baseline.\n"
  },
  {
    "name": "baselines-preview-destroy-baseline",
    "description": "Delete baseline\n\n**Preview.** Available to teams with the `baselines_api` feature flag.\n\nDelete a baseline.\n"
  },
  {
    "name": "billing-list-usage",
    "description": "Retrieve billing usage\n\nReturns the billing usage of a project\n"
  },
  {
    "name": "events-list",
    "description": "List events\n\nLists actions performed by users on your account.\n"
  },
  {
    "name": "firewalls-get-all-firewall-assignments",
    "description": "List firewall assignments\n\nReturns a list of all servers and virtual machines assigned to a firewall."
  },
  {
    "name": "firewalls-list",
    "description": "List firewalls\n\nList firewalls"
  },
  {
    "name": "firewalls-create",
    "description": "Create firewall\n\nCreate a firewall"
  },
  {
    "name": "firewalls-get",
    "description": "Retrieve firewall\n\nReturns a single firewall by its ID."
  },
  {
    "name": "firewalls-delete",
    "description": "Delete firewall"
  },
  {
    "name": "firewalls-update",
    "description": "Update firewall\n\nUpdates a firewall by its ID."
  },
  {
    "name": "firewalls-list-assignments",
    "description": "Firewall assignments\n\nReturns a list of all servers and virtual machines assigned to a particular firewall."
  },
  {
    "name": "firewalls-delete-assignment",
    "description": "Delete assignment\n\nRemoves a server or a virtual machine from a firewall by its assignment ID."
  },
  {
    "name": "elastic-ips-list-elastic-ips",
    "description": "List Elastic IPs\n\nList all Elastic IPs for the authenticated team. Elastic IPs are static public IP addresses that can be assigned to servers and moved between servers within the same project.\n"
  },
  {
    "name": "elastic-ips-create-elastic-ip",
    "description": "Create an Elastic IP\n\nCreates a new Elastic IP and assigns it to the specified server. The IP is provisioned asynchronously—the response will show status `configuring` and the `id` will be `null` until provisioning completes. Currently only IPv4 /32 addresses in routed mode are supported.\n"
  },
  {
    "name": "elastic-ips-get-elastic-ip",
    "description": "Retrieve an Elastic IP\n\nReturns a single Elastic IP by its ID.\n"
  },
  {
    "name": "elastic-ips-delete-elastic-ip",
    "description": "Release an Elastic IP\n\nReleases an Elastic IP, returning it to the available pool. The IP will transition to `releasing` status before being fully removed. Only Elastic IPs with status `active` or `error` can be released.\n"
  },
  {
    "name": "elastic-ips-update-elastic-ip",
    "description": "Move an Elastic IP\n\nMoves an Elastic IP to a different server within the same project and site. The reassignment is performed asynchronously. The Elastic IP must be in `active` status, the target server must belong to the same project, and the target server must be in the same site as the currently assigned server.\n"
  },
  {
    "name": "elastic-ips-list-elastic-ip-bgp-sessions",
    "description": "List BGP sessions\n\nList the BGP sessions announcing an elastic IP"
  },
  {
    "name": "elastic-ips-create-elastic-ip-bgp-session",
    "description": "Create a BGP session\n\nAnnounce an elastic IP from a server over BGP"
  },
  {
    "name": "elastic-ips-get-elastic-ip-bgp-session",
    "description": "Retrieve a BGP session\n\nRetrieve a BGP session announcing an elastic IP"
  },
  {
    "name": "elastic-ips-delete-elastic-ip-bgp-session",
    "description": "Delete a BGP session\n\nStop announcing an elastic IP from a server"
  },
  {
    "name": "firewalls-assignments-create",
    "description": "Assign server to firewall\n\nAssigns a server or a virtual machine to a firewall by its ID."
  },
  {
    "name": "ip-addresses-list",
    "description": "List IPs\n\nList all Management and Additional IP Addresses.\n • Management IPs are IPs that are used for the management IP of a device.\n   This is a public IP address that a device is born and dies with. It never changes during the lifecycle of the device.\n • Additional IPs are individual IPs that can be added to a device as an additional IP that can be used.\n"
  },
  {
    "name": "ip-addresses-get",
    "description": "Retrieve an IP\n\nRetrieve an IP Address"
  },
  {
    "name": "teams-members-get-team-members",
    "description": "List members"
  },
  {
    "name": "team-members-post-team-members",
    "description": "Create member"
  },
  {
    "name": "team-members-delete",
    "description": "Remove a member"
  },
  {
    "name": "operating-systems-list-plans",
    "description": "List operating systems\n\nLists all operating systems available to deploy and reinstall.\n"
  },
  {
    "name": "kubernetes-clusters-list-kubernetes-clusters",
    "description": "List Kubernetes Clusters\n\nLists all Kubernetes clusters for a project.\n"
  },
  {
    "name": "kubernetes-clusters-create-kubernetes-cluster",
    "description": "Create a Kubernetes Cluster\n\nCreates a new managed Kubernetes cluster. Maximum of 1 cluster per project.\n\n**Note:** Only users with the `owner`, `administrator`, or `collaborator` role can create clusters. Users with the `billing` role cannot perform this action.\n\nCluster names must follow Kubernetes naming rules: lowercase alphanumeric characters or hyphens, must start and end with an alphanumeric character, and be at most 63 characters long.\n"
  },
  {
    "name": "kubernetes-clusters-list-available-versions",
    "description": "List Available Kubernetes Versions\n\nReturns the list of available Kubernetes versions for cluster creation and upgrades. Versions are sourced from the RKE2 release channels and cached for 24 hours.\n\nEach version object includes:\n- `latest`: The full version string (e.g., `v1.35.3+rke2r1`)\n- `minor`: The minor version number (e.g., `1.35`)\n\nThe API returns the latest 5 supported minor versions. When upgrading clusters, you can only upgrade one minor version at a time (e.g., from 1.34 to 1.35).\n"
  },
  {
    "name": "kubernetes-clusters-get-kubernetes-cluster",
    "description": "Get a Kubernetes Cluster\n\nRetrieves detailed information about a Kubernetes cluster including its status, control plane, worker node details, and individual node information.\n"
  },
  {
    "name": "kubernetes-clusters-delete-kubernetes-cluster",
    "description": "Delete a Kubernetes Cluster\n\nDeletes a Kubernetes cluster. This action is irreversible and will destroy all cluster resources.\n\n**Note:** Only users with the `owner`, `administrator`, or `collaborator` role can delete clusters. Users with the `billing` role cannot perform this action.\n"
  },
  {
    "name": "kubernetes-clusters-update-kubernetes-cluster",
    "description": "Update Kubernetes Cluster\n\nUpdates a Kubernetes cluster by scaling nodes or upgrading the Kubernetes version. The cluster must be in `Provisioned` phase to accept updates.\n\n## Scaling Operations\n\nExactly one of `worker_count` or `control_plane_count` must be provided per request. You cannot scale workers and control plane nodes in the same request.\n\nWhen scaling up, the API validates that sufficient server stock is available for the requested delta (e.g., scaling from 2 to 5 workers checks for 3 available servers).\n\nWhen scaling from 0 workers, you must provide a `worker_plan` since there is no existing configuration to inherit the plan from.\n\nControl plane scaling has a minimum of 1 node. You cannot scale control plane nodes to zero.\n\n## Version Upgrades\n\nProvide a `kubernetes_version` parameter to upgrade the cluster to a new Kubernetes version. Version upgrades follow these rules:\n\n- **No downgrades**: You cannot downgrade to a lower version than currently installed\n- **One minor version at a time**: You can only upgrade one minor version at a time (e.g., from 1.34 to 1.35, not from 1.34 to 1.36)\n- **Mutually exclusive**: Version upgrades cannot be combined with scaling operations in the same request\n- **Available versions only**: The target version must be in the list returned by `GET /kubernetes_clusters/available_versions`\n\nReturns 202 Accepted when an update operation is triggered. Poll the GET endpoint to monitor progress. Returns 200 OK if no change is needed (no-op).\n"
  },
  {
    "name": "kubernetes-clusters-get-kubeconfig",
    "description": "Get Kubernetes Cluster Kubeconfig\n\nRetrieves the kubeconfig file for a Kubernetes cluster. The kubeconfig is only available once the cluster is fully provisioned.\n\n**Note:** Only users with the `owner`, `administrator`, or `collaborator` role can access cluster credentials. Users with the `billing` role cannot perform this action.\n"
  },
  {
    "name": "lks-list-lks-clusters",
    "description": "List LKS clusters\n\nLists every LKS cluster of a project. The response is not paginated; `meta.total` is the number of clusters returned.\n"
  },
  {
    "name": "lks-create-lks-cluster",
    "description": "Create an LKS cluster\n\nCreates an LKS cluster. The cluster is the control plane only — worker capacity is added separately through node pools (`POST /lks/clusters/{cluster_id}/nodepools`).\n\n`site` must be one of the slugs returned by `GET /lks/sites`, and `kubernetes_version` must be a patch listed by `GET /lks/available_versions` with `available_for_creation: true`.\n\nThe cluster is returned immediately with `status: \"provisioning\"`. Poll `GET /lks/clusters/{id}` until `status` is `ready`, then fetch the kubeconfig.\n"
  },
  {
    "name": "lks-get-lks-cluster",
    "description": "Get an LKS cluster\n\nRetrieves a single LKS cluster.\n\n`status` is an open enum sourced from the platform controller — `provisioning`, `ready`, `updating`, `scaling`, `upgrading`, `paused`, `deleting` and `deleted` are the values in use today, and new ones may appear without notice. `reason` and `message` carry the machine-readable and human-readable detail behind the current `status`.\n"
  },
  {
    "name": "lks-delete-lks-cluster",
    "description": "Delete an LKS cluster\n\nMarks the cluster for deletion. The call returns as soon as the tombstone is written; the platform then tears the cluster and its node pools down asynchronously. A cluster that is already deleted, or that is paused, rejects the request.\n"
  },
  {
    "name": "lks-update-lks-cluster",
    "description": "Update an LKS cluster\n\nRenames a cluster, edits its description, or upgrades the control plane. At least one of `name`, `description` or `kubernetes_version` must be provided.\n\nSetting a newer `kubernetes_version` consents to a control-plane upgrade; the value must be a patch listed by `GET /lks/available_versions` with `available_for_upgrade: true` and must not be lower than the current one. Node pools are upgraded separately and must never run a patch newer than the control plane.\n\nThe cluster must be idle: a cluster that is provisioning, updating, scaling, upgrading, paused or deleting rejects the request with 409.\n"
  },
  {
    "name": "lks-get-lks-cluster-kubeconfig",
    "description": "Get the cluster kubeconfig\n\nReturns the kubeconfig for the cluster. It only exists once the control plane is up, so this endpoint answers 409 `NOT_READY` while the cluster is still provisioning — poll `GET /lks/clusters/{id}` until `kubeconfig_url` is set.\n"
  },
  {
    "name": "lks-list-lks-node-pools",
    "description": "List node pools\n\nLists every node pool of an LKS cluster. The response is not paginated; `meta.total` is the number of node pools returned.\n"
  },
  {
    "name": "lks-create-lks-node-pool",
    "description": "Create a node pool\n\nAdds a node pool to an LKS cluster. `mode` decides where the pool's nodes come from:\n\n- `on_demand` (default): the platform provisions `count` servers of `plan` from stock, so both fields are required. Creation is rejected with 422 before any server is provisioned when the plan is not a bare metal plan, the cluster's site is not available for LKS, or the requested `count` exceeds available stock at that site.\n- `allocated`: the pool is built from `server_ids`, bare metal servers already in the cluster project. Each server is reinstalled with the LKS node image, which erases its disks. `plan` and `count` are rejected: the pool uses the plan the servers share, and `count` is the number of servers. Each server that fails an eligibility check is reported as its own 422 error, pointing at its index in `server_ids` and listing every reason in `meta.reasons`. `GET /lks/allocatable_servers` shows which servers can join. Allocated node pools are available only in on-demand projects: a reserved project is refused with 422 `RESERVED_PROJECT_NOT_SUPPORTED`.\n\n`kubernetes_version` defaults to the control-plane patch and may never be newer than it. `max_pods_per_node` and `mode` are set once, here — they cannot be changed later.\n"
  },
  {
    "name": "lks-get-lks-node-pool",
    "description": "Get a node pool\n\nRetrieves a single node pool of an LKS cluster. `ready_nodes` reports how many of the pool's `count` nodes have joined the cluster.\n"
  },
  {
    "name": "lks-delete-lks-node-pool",
    "description": "Delete a node pool\n\nMarks the node pool for deletion. The call returns as soon as the tombstone is written; the platform then drains and releases the nodes asynchronously.\n"
  },
  {
    "name": "lks-update-lks-node-pool",
    "description": "Update a node pool\n\nScales, renames, upgrades, re-labels or changes the servers of a node pool. At least one attribute must be provided.\n\n`labels` and `taints` are declarative replacements, not merges: omit the field to leave it untouched, send the whole map/list to replace it, or send `{}` / `[]` to clear it.\n\nA newer `kubernetes_version` rolls a node-recreating upgrade; it must not be lower than the pool's current patch nor newer than the control-plane patch. `max_pods_per_node` and `mode` are immutable — a PATCH that carries either is rejected with 422 even if the value is unchanged.\n\nFor an allocated node pool, `server_ids` replaces `count`: send the whole set of servers the pool should have. Added servers are checked as on create and reinstalled to join; removed servers are drained and reinstalled with a clean OS, with no data, keys or user data restored. A server set change cannot be combined with a `kubernetes_version` change.\n\nRaising `count` checks available stock of the pool's plan at the cluster's site for the added nodes only (new `count` minus current `count`). When stock is insufficient, the request is rejected with 422 `INSUFFICIENT_STOCK` and the node pool is left unchanged. Lowering `count` is not checked against stock.\n\nThe node pool must be idle: one that is provisioning, updating, scaling, upgrading, paused or deleting rejects the request with 409.\n"
  },
  {
    "name": "lks-list-lks-nodes",
    "description": "List nodes\n\nLists the nodes of a node pool, with the status of each node and of the server it runs on. Each node's `id` is a stable node ID (format: `lksno_<hash>`); `name` is its Kubernetes node name, as shown by `kubectl get nodes`. The response is not paginated; `meta.total` is the number of nodes returned.\n"
  },
  {
    "name": "lks-list-lks-available-versions",
    "description": "List available Kubernetes versions\n\nLists the Kubernetes patches the platform offers, with their lifecycle flags. Use a version with `available_for_creation: true` when creating a cluster or a node pool, and one with `available_for_upgrade: true` when upgrading. Exactly one entry has `default: true`.\n"
  },
  {
    "name": "lks-list-lks-sites",
    "description": "List sites available for LKS\n\nLists the sites that can host an LKS cluster, one entry per site. Pass an entry's `id` (the site slug) as `site` when creating a cluster. `country` is null when the underlying site has no region assigned.\n"
  },
  {
    "name": "lks-list-lks-allocatable-servers",
    "description": "List servers that can join an allocated node pool\n\nLists a project's servers at a site, with whether each one can join an allocated node pool right now. Pass the `id` of an allocatable server in `server_ids` when creating or updating an allocated node pool.\n\nWhen `allocatable` is false, `reasons` lists why, using the same codes that node pool create and update return per server. `node_pool_id` and `cluster_id` identify the pool a server already belongs to.\n"
  },
  {
    "name": "plans-list",
    "description": "List plans\n\nLists all plans. Availability by region is included in `attributes.regions.locations.available[*]` node for a given plan.\n"
  },
  {
    "name": "plans-get",
    "description": "Retrieve plan"
  },
  {
    "name": "plans-get-bandwidth",
    "description": "List bandwidth plans\n\nLists all bandwidth plans."
  },
  {
    "name": "plans-update-bandwidth",
    "description": "Update bandwidth packages\n\nAllows to increase or decrease bandwidth packages. Only admins and owners can request.\n"
  },
  {
    "name": "plans-list-storage",
    "description": "List storage plans"
  },
  {
    "name": "plans-get-lks-plans",
    "description": "List LKS plans\n\nLists bare metal plans available to LKS with per-site capacity for a node pool.\n`attributes.regions.locations.in_stock_count` gives the number of servers a node pool can get, keyed by site slug.\n"
  },
  {
    "name": "plans-get-managed-database-plans",
    "description": "List managed database plans"
  },
  {
    "name": "plans-vm-list",
    "description": "List VM plans"
  },
  {
    "name": "public-networks-get-public-networks",
    "description": "List networks\n\n**Preview.** Available at locations where the `public_network` feature is enabled.\n\nList the customer networks owned by the team"
  },
  {
    "name": "public-networks-create-public-network",
    "description": "Create a network\n\n**Preview.** Available at locations where the `public_network` feature is enabled.\n\nProvision a customer network: an IPv4 block of the chosen size plus a paired IPv6 /64. The network is allocated synchronously and returned in the response; billing is settled in the background."
  },
  {
    "name": "public-networks-get-public-network",
    "description": "Retrieve a network\n\nRetrieve a customer network"
  },
  {
    "name": "public-networks-destroy-public-network",
    "description": "Delete a network\n\n**Preview.** Available at locations where the `public_network` feature is enabled.\n\nDelete a customer network. Only allowed while the network has no IPs in use."
  },
  {
    "name": "public-networks-update-public-network-ip",
    "description": "Update a network IP\n\n**Preview.** Available at locations where the `public_network` feature is enabled.\n\nReserve an available address of a network for your own use, so servers are never attached to the network with it, or release an address you reserved."
  },
  {
    "name": "projects-list",
    "description": "List projects\n\nReturns a list of all projects for the current team\n"
  },
  {
    "name": "projects-create",
    "description": "Create project"
  },
  {
    "name": "projects-get-project",
    "description": "Retrieve project\n\nReturns a single project belonging to the current team\n"
  },
  {
    "name": "projects-delete",
    "description": "Delete project\n\nDeletes a project and releases associated resources. Any Elastic IPs assigned to the project are automatically released and returned to the available pool."
  },
  {
    "name": "projects-update",
    "description": "Update project"
  },
  {
    "name": "SSH-keys-list",
    "description": "List SSH Keys\n\nList all SSH Keys in the project. These keys can be used to access servers after deploy and reinstall actions.\n"
  },
  {
    "name": "SSH-keys-get",
    "description": "Retrieve Project SSH Key\n\nList all SSH Keys in the project. These keys can be used to access servers after deploy and reinstall actions.\n"
  },
  {
    "name": "SSH-keys-remove-from-project",
    "description": "Delete Project SSH Key\n\nAllow you remove SSH Keys in a project. Remove a SSH Key from the project won't revoke the SSH Keys access for previously deploy and reinstall actions.\n"
  },
  {
    "name": "SSH-keys-modify-project-key",
    "description": "Update Project SSH Key\n\nAllow you update SSH Key in a project. These keys can be used to access servers after deploy and reinstall actions.\n"
  },
  {
    "name": "SSH-keys-list-all",
    "description": "List SSH Keys\n\nList all SSH Keys in the project. These keys can be used to access servers after deploy and reinstall actions.\n"
  },
  {
    "name": "SSH-keys-create",
    "description": "Create SSH Key\n\nAllows you create SSH Keys. These keys can be used to access servers after deploy and reinstall actions.\n"
  },
  {
    "name": "SSH-keys-retrieve",
    "description": "Retrieve SSH Key\n\nList all SSH Keys in the project. These keys can be used to access servers after deploy and reinstall actions.\n"
  },
  {
    "name": "SSH-keys-delete",
    "description": "Delete SSH Key\n\nAllows you remove SSH Keys in a project. Remove a SSH Key from the project won't revoke the SSH Keys access for previously deploy and reinstall actions.\n"
  },
  {
    "name": "SSH-keys-update",
    "description": "Update SSH Key\n\nAllows you update SSH Key in a project. These keys can be used to access servers after deploy and reinstall actions.\n"
  },
  {
    "name": "projects-ssh-keys-post-project-ssh-key",
    "description": "Create SSH Key\n\nAllow you create SSH Keys in a project. These keys can be used to access servers after deploy and reinstall actions.\n"
  },
  {
    "name": "object-storage-get-storage-usage",
    "description": "List storage usage\n\nReturns daily object storage usage for a project. Each row reports the canonical usage in bytes for a single storage on a given day, plus the provider-reported raw value.\n"
  },
  {
    "name": "object-storage-get-storage-access-keys",
    "description": "List access keys\n\nLists object storage access keys for a project, grouped by storage class. Secrets are never returned by this endpoint."
  },
  {
    "name": "object-storage-post-storage-access-keys",
    "description": "Create access key\n\nCreates an object storage IAM access key for a project. The secret is returned only once, in this response, and cannot be retrieved again. The provider is selected by `storage_class`: `standard` provisions the key on Wasabi and `high_performance` provisions it on VAST."
  },
  {
    "name": "object-storage-delete-storage-access-keys-username",
    "description": "Delete access key\n\nPermanently deletes an object storage access key and its associated provider-side credentials. Deletion cannot be undone: it revokes the key's credentials and removes the key from the storage provider. For `standard` (Wasabi) keys, the IAM user is removed from each of the project's bucket policies, all of the user's access keys are revoked, and the IAM user is deleted. For `high_performance` (VAST) keys, the VAST user's S3 keys are revoked, its attached S3 policies are deleted, and the VAST user is removed."
  },
  {
    "name": "object-storage-get-storage-bucket-access-keys",
    "description": "List bucket access keys\n\nLists IAM access keys associated with an object storage bucket. Secrets are never returned by this endpoint."
  },
  {
    "name": "object-storage-get-storage-buckets",
    "description": "List buckets\n\nLists all object storages from a team."
  },
  {
    "name": "object-storage-post-storage-buckets",
    "description": "Create bucket\n\nCreates a new object storage bucket for a project."
  },
  {
    "name": "object-storage-get-storage-bucket",
    "description": "Retrieve bucket\n\nShows details of a specific object storage."
  },
  {
    "name": "object-storage-delete-storage-buckets",
    "description": "Delete bucket\n\nAllows you to remove an object storage from a project."
  },
  {
    "name": "object-storage-patch-storage-buckets",
    "description": "Update bucket\n\nUpdates versioning, locking and bucket logging settings for an object storage bucket."
  },
  {
    "name": "object-storage-get-storage-bucket-lifecycle-rules",
    "description": "List lifecycle rules\n\nLists all lifecycle rules for a specific object storage bucket."
  },
  {
    "name": "object-storage-post-storage-bucket-lifecycle-rules",
    "description": "Create lifecycle rule\n\nCreates a new lifecycle rule for an object storage bucket. Lifecycle rules automate object expiration based on age."
  },
  {
    "name": "object-storage-get-storage-bucket-lifecycle-rule",
    "description": "Retrieve lifecycle rule\n\nRetrieves details of a specific lifecycle rule."
  },
  {
    "name": "object-storage-delete-storage-bucket-lifecycle-rule",
    "description": "Delete lifecycle rule\n\nDeletes a lifecycle rule from an object storage bucket."
  },
  {
    "name": "object-storage-patch-storage-bucket-lifecycle-rule",
    "description": "Update lifecycle rule\n\nUpdates an existing lifecycle rule for an object storage bucket."
  },
  {
    "name": "object-storage-get-storage-bucket-metrics",
    "description": "Retrieve bucket metrics\n\nRetrieves usage metrics for a specific object storage bucket, including storage consumption and estimated cost for the current billing period."
  },
  {
    "name": "user-data-get-project-users-data",
    "description": "List Project user data\n\nList all Users Data in the project. These scripts can be used to configure servers with user data.\n"
  },
  {
    "name": "user-data-get-project-user-data",
    "description": "Retrieve Project user data\n\nGet User Data in the project. These scripts can be used to configure servers with user data.\n"
  },
  {
    "name": "user-data-delete-project-user-data",
    "description": "Delete Project user data\n\nAllow you remove User Data in a project.\n"
  },
  {
    "name": "user-data-create",
    "description": "Create Project user data\n\nAllows you to create User Data in a project, which can be used to perform custom setup on your servers after deploy and reinstall.\n"
  },
  {
    "name": "user-data-update-for-project",
    "description": "Update Project user data\n\nAllow you update User Data in a project.\n"
  },
  {
    "name": "user-data-list",
    "description": "List user data\n\nList all Users Data in the project. These scripts can be used to configure servers with user data.\n"
  },
  {
    "name": "user-data-create-new",
    "description": "Create user data\n\nAllows you to create User Data in a team, which can be used to perform custom setup on your servers after deploy and reinstall.\n"
  },
  {
    "name": "user-data-retrieve",
    "description": "Retrieve user data\n\nGet User Data in the project. These scripts can be used to configure servers with user data.\n"
  },
  {
    "name": "user-data-delete",
    "description": "Delete user data"
  },
  {
    "name": "user-data-update",
    "description": "Update user data\n\nAllow you update User Data in a team.\n"
  },
  {
    "name": "clusters-get-project-cluster-requirements",
    "description": "Get cluster requirements\n\nShows your cluster's requirements for review: the requirements and what is expected of each, the node groups, the version to sign and who signed. Only available for projects that have a GPU cluster; any other project answers 404 PROJECT_NOT_A_CLUSTER. While the requirements are a draft, their content is empty."
  },
  {
    "name": "clusters-update-project-cluster-requirements",
    "description": "Change cluster requirements\n\nApplies one change to your requirements: add or remove a requirement or the checks of a block, or set what a requirement expects. Signed requirements are locked and answer 409 REQUIREMENTS_SIGNED until your Latitude.sh contact reopens them. Only available for projects that have a GPU cluster; any other project answers 404 PROJECT_NOT_A_CLUSTER. Needs an owner, administrator or collaborator."
  },
  {
    "name": "clusters-sign-project-cluster-requirements",
    "description": "Sign cluster requirements\n\nSigns the requirements as you, for the requirements_version you were shown. A version that no longer matches the requirements is refused. Only available for projects that have a GPU cluster; any other project answers 404 PROJECT_NOT_A_CLUSTER. Needs an owner or administrator."
  },
  {
    "name": "clusters-get-project-cluster-requirement-signoffs",
    "description": "List cluster requirement sign-offs\n\nLists who signed the requirements and when, newest first. Only available for projects that have a GPU cluster; any other project answers 404 PROJECT_NOT_A_CLUSTER."
  },
  {
    "name": "clusters-get-project-cluster-node-groups",
    "description": "List cluster node groups\n\nLists your cluster's node groups. Only available for projects that have a GPU cluster; any other project answers 404 PROJECT_NOT_A_CLUSTER. While the requirements are a draft, the list is empty."
  },
  {
    "name": "clusters-create-project-cluster-node-group",
    "description": "Create a cluster node group\n\nAdds a node group to your cluster. Only available for projects that have a GPU cluster; any other project answers 404 PROJECT_NOT_A_CLUSTER. Signed requirements are locked and answer 409 REQUIREMENTS_SIGNED until your Latitude.sh contact reopens them. Needs an owner, administrator or collaborator."
  },
  {
    "name": "clusters-delete-project-cluster-node-group",
    "description": "Delete a cluster node group\n\nRemoves a node group from your cluster. You can't remove it while your requirements are signed, or while requirements apply only to this node group."
  },
  {
    "name": "clusters-update-project-cluster-node-group",
    "description": "Update a cluster node group\n\nChanges the attributes sent of one of your cluster's node groups. Only available for projects that have a GPU cluster; any other project answers 404 PROJECT_NOT_A_CLUSTER. Signed requirements are locked and answer 409 REQUIREMENTS_SIGNED until your Latitude.sh contact reopens them. Needs an owner, administrator or collaborator."
  },
  {
    "name": "regions-get",
    "description": "List regions\n\nLists all [available locations](https://latitude.sh/locations). For server availability by location, please see the [Plans API](/reference/get-plans).\n\n"
  },
  {
    "name": "regions-fetch",
    "description": "Retrieve region"
  },
  {
    "name": "roles-list",
    "description": "List roles\n\nReturns a list of all roles that can be assigned to users\n"
  },
  {
    "name": "roles-get",
    "description": "Retrieve role"
  },
  {
    "name": "sandboxes-preview-get-sandboxes",
    "description": "List sandboxes\n\n**Preview.** Available to teams with the `sandboxes_api` feature flag. The shape of this\nendpoint may change before general availability.\n\nList the sandboxes of a project, up to 100 per page.\n"
  },
  {
    "name": "sandboxes-preview-create-sandbox",
    "description": "Create sandbox\n\n**Preview.** Available to teams with the `sandboxes_api` feature flag. The shape of this\nendpoint may change before general availability.\n\nCreate a sandbox in a project.\n"
  },
  {
    "name": "sandboxes-preview-get-sandbox",
    "description": "Retrieve sandbox\n\n**Preview.** Available to teams with the `sandboxes_api` feature flag.\n\nRetrieve a single sandbox.\n"
  },
  {
    "name": "sandboxes-preview-destroy-sandbox",
    "description": "Delete sandbox\n\n**Preview.** Available to teams with the `sandboxes_api` feature flag.\n\nDelete a sandbox. Deletion completes in the background.\n"
  },
  {
    "name": "sandboxes-preview-exec-sandbox",
    "description": "Run a command in a sandbox\n\n**Preview.** Available to teams with the `sandboxes_api` feature flag. The shape of this\nendpoint may change before general availability.\n\nRun a command in a sandbox and wait for its output.\n"
  },
  {
    "name": "servers-list",
    "description": "List servers\n\nReturns a list of all servers belonging to the team.\n"
  },
  {
    "name": "servers-create",
    "description": "Create server"
  },
  {
    "name": "servers-get",
    "description": "Retrieve server\n\nReturns a server that belongs to the team.\n"
  },
  {
    "name": "servers-delete",
    "description": "Remove server"
  },
  {
    "name": "servers-update",
    "description": "Update server"
  },
  {
    "name": "servers-get-deploy-config",
    "description": "Retrieve deploy config"
  },
  {
    "name": "servers-update-deploy-config",
    "description": "Update deploy config"
  },
  {
    "name": "servers-lock",
    "description": "Lock server\n\nLocks the server. A locked server cannot be deleted or modified and no actions can be performed on it."
  },
  {
    "name": "servers-unlock",
    "description": "Unlock server\n\nUnlocks the server. A locked server cannot be deleted or modified and no actions can be performed on it."
  },
  {
    "name": "servers-get-out-of-band",
    "description": "List out-of-band connections"
  },
  {
    "name": "servers-start-out-of-band-connection",
    "description": "Create out-of-band connection"
  },
  {
    "name": "servers-run-action",
    "description": "Run power action\n\nPerforms an action on a given server:\n- `power_on`\n- `power_off`\n- `reboot`\n"
  },
  {
    "name": "servers-create-ipmi-session",
    "description": "Create IPMI credentials\n\nGenerates IPMI credentials for a given server. Open `ipmi_url` in a browser to reach the server's IPMI directly, and sign in with the returned username and password.\n\nRelated guide: https://docs.latitude.sh/docs/ipmi\n"
  },
  {
    "name": "servers-start-rescue-mode",
    "description": "Put server in rescue mode\n\nStarts rescue mode on a given server."
  },
  {
    "name": "servers-exit-rescue-mode",
    "description": "Exits rescue mode\n\nExits rescue mode on a given server."
  },
  {
    "name": "servers-schedule-deletion",
    "description": "Schedule server deletion\n\nSchedules the server to be removed at the end of the billing cycle."
  },
  {
    "name": "servers-unschedule-deletion",
    "description": "Unschedule server deletion\n\nUnschedules the server removal at the end of the billing cycle."
  },
  {
    "name": "servers-reinstall",
    "description": "Run Server Reinstall"
  },
  {
    "name": "filesystem-storage-list-filesystems",
    "description": "List filesystems\n\nLists all the filesystems from a team."
  },
  {
    "name": "filesystem-storage-create-filesystem",
    "description": "Create filesystem\n\nAllows you to add persistent storage to a project. These filesystems can be used to store data across your servers."
  },
  {
    "name": "filesystem-storage-delete-filesystem",
    "description": "Delete filesystem\n\nAllows you to remove a filesystem from a project."
  },
  {
    "name": "filesystem-storage-update-filesystem",
    "description": "Update filesystem\n\nIncreases the size of a filesystem. Filesystems cannot be shrunk."
  },
  {
    "name": "filesystem-storage-get-filesystem-attachment",
    "description": "Get filesystem attachment\n\nReturns whether a server is attached to the storage network the filesystem is served on. Poll it after attaching: once the status is \"attached\", configure the returned storage network on the server and mount the filesystem."
  },
  {
    "name": "filesystem-storage-attach-filesystem",
    "description": "Attach filesystem to server\n\nAttaches a running server to the private storage network the filesystem is served on, so it can mount the filesystem. The attach runs asynchronously and is idempotent."
  },
  {
    "name": "filesystem-storage-detach-filesystem",
    "description": "Detach filesystem from server\n\nDetaches a server from the storage network the filesystem is served on, removing its storage IP and VLAN. The network stays while a volume is still mapped to the server, since volumes use the same network. The detach runs asynchronously: poll GET .../attach for its status."
  },
  {
    "name": "block-storage-list-volumes",
    "description": "List volumes\n\nLists all the volumes from a team."
  },
  {
    "name": "block-storage-create-volume",
    "description": "Create volume\n\nAllows you to add persistent storage to a project. These volumes can be used to store data across your servers."
  },
  {
    "name": "block-storage-retrieve-volume",
    "description": "Retrieve volume\n\nShows details of a specific volume."
  },
  {
    "name": "block-storage-delete-volume",
    "description": "Delete volume\n\nAllows you to remove a volume from a project."
  },
  {
    "name": "block-storage-update-volume",
    "description": "Update volume\n\nIncreases the size of a high performance volume. Shrinking is not supported. Billing is prorated to the new size."
  },
  {
    "name": "block-storage-mount-volume",
    "description": "Mount volume (deprecated)\n\nMounts a volume by adding the client to an allowed list"
  },
  {
    "name": "block-storage-map-volume",
    "description": "Map volume\n\nMaps a high performance volume to a server over NVMe-TCP. Teams with multi-host mapping enabled can map a volume to several servers, once per server; otherwise a volume maps to one server. Every mapped server writes to the same NVMe namespace, so use a cluster-aware filesystem when more than one server mounts the volume."
  },
  {
    "name": "block-storage-unmap-volume",
    "description": "Unmap volume\n\nUnmaps a high performance volume from one of the servers it is mapped to."
  },
  {
    "name": "tags-list",
    "description": "List tags\n\nList all Tags in the team.\n"
  },
  {
    "name": "tags-create",
    "description": "Create tag\n\nCreate a Tag in the team.\n"
  },
  {
    "name": "tags-delete",
    "description": "Delete tag\n\nUpdate a Tag in the team.\n"
  },
  {
    "name": "tags-update",
    "description": "Update tag\n\nUpdate a Tag in the team.\n"
  },
  {
    "name": "teams-get",
    "description": "Retrieve team"
  },
  {
    "name": "teams-create",
    "description": "Create team"
  },
  {
    "name": "teams-update",
    "description": "Update team"
  },
  {
    "name": "traffic-get",
    "description": "Retrieve traffic"
  },
  {
    "name": "traffic-get-quota",
    "description": "Retrieve traffic quota"
  },
  {
    "name": "user-profile-get",
    "description": "Retrieve profile\n\nRetrieve the current user profile\n"
  },
  {
    "name": "user-profile-update",
    "description": "Update profile\n\nUpdate the current user profile\n"
  },
  {
    "name": "user-profile-list-teams",
    "description": "List user teams\n\nReturns a list of all teams the user belongs to\n"
  },
  {
    "name": "marketplace-apps-list-marketplace-apps",
    "description": "List marketplace apps\n\nLists the marketplace apps available to deploy on Virtual Machines. Only published apps are returned."
  },
  {
    "name": "marketplace-apps-get-marketplace-app",
    "description": "Retrieve a marketplace app\n\nRetrieve a single marketplace app by ID or slug. Only published apps are visible."
  },
  {
    "name": "virtual-machines-list",
    "description": "List VMs\n\nShow all Team's Virtual Machines.\n"
  },
  {
    "name": "virtual-machines-create",
    "description": "Create VM\n\nCreates a new Virtual Machine.\n"
  },
  {
    "name": "virtual-machines-get",
    "description": "Retrieve VM\n\nShow a Virtual Machine.\n"
  },
  {
    "name": "virtual-machines-delete",
    "description": "Destroy VM\n\nDestroys a Virtual Machine.\n"
  },
  {
    "name": "virtual-machines-update-virtual-machine",
    "description": "Update VM\n\nUpdates a Virtual Machine: its display name (hostname), tags or billing cycle (200), or, sent on its\nown, its `plan` for a vertical upgrade (202).\n"
  },
  {
    "name": "virtual-machines-create-virtual-machine-action",
    "description": "Run VM power action\n\nPerforms a power action on a given virtual machine:\n- `power_on` - Starts the virtual machine\n- `power_off` - Stops the virtual machine\n- `reboot` - Restarts the virtual machine\n\n`power_on` is never blocked. A `power_off` or `reboot` returns `409 Conflict` when a backup is in progress for the virtual machine.\n"
  },
  {
    "name": "virtual-machines-show-virtual-machine-metrics",
    "description": "Retrieve VM metrics\n\nRetrieve a time series for a single metric of a Virtual Machine."
  },
  {
    "name": "virtual-machines-list-network-attachments",
    "description": "List VM network attachments\n\nLists the secondary network attachments currently configured for a Virtual Machine.\n"
  },
  {
    "name": "virtual-machines-create-network-attachment",
    "description": "Attach a network to a VM\n\nAttaches a virtual network (VLAN) to a Virtual Machine. Work runs asynchronously and returns 202 Accepted. A running VM restarts so the new NIC reaches the guest; a VM that is not running picks it up when it next starts.\n\nAfter the restart, check the interface inside the guest (`ip -br addr`):\n\n- VMs created with `apply_network_on_boot` enabled (the default) configure the NIC on boot, with the attachment's `address` when one was given. Nothing else to do.\n- VMs created before that option existed, or with it disabled, leave the NIC without an address. Once the VM has restarted, read the attachment's `mac_address` and `address` from `GET /virtual_machines/{virtual_machine_id}/network_attachments` and configure the interface with that MAC address yourself, as described in [Private networks: configure the OS](https://www.latitude.sh/docs/networking/private-networks#step-3-configure-the-os). The NIC gets a new MAC address each time a network is attached, so update your configuration after detaching and attaching a network again.\n\nKeep network configuration of your own in a separate file. With `apply_network_on_boot`, every boot, including a restart started inside the guest, rewrites cloud-init's own network file (for example `/etc/netplan/50-cloud-init.yaml`), so changes made there are lost. To stop that on a VM, create `/etc/cloud/cloud.cfg.d/99-disable-network-config.cfg` containing `network: {config: disabled}`; cloud-init then leaves the network configuration alone on every boot, and networks attached afterwards must be configured by hand.\n\nSome virtual machines run on older infrastructure that doesn't support network attachments. On those VMs, attaching or detaching a network returns 422 `VIRTUAL_NETWORK_ATTACHMENT_UNSUPPORTED` and leaves the VM unchanged.\n"
  },
  {
    "name": "virtual-machines-destroy-network-attachment",
    "description": "Detach a network from a VM\n\nDetaches a virtual network (VLAN) from a Virtual Machine. Work runs asynchronously and returns 202 Accepted. A running VM restarts so the NIC is removed from the guest; a VM that is not running loses it when it next starts.\n\nOn VMs created with `apply_network_on_boot` enabled, that boot also removes the NIC's configuration. If you configured the NIC yourself, remove that configuration before detaching, as described in [Private networks: configure the OS](https://www.latitude.sh/docs/networking/private-networks#step-3-configure-the-os).\n\nSome virtual machines run on older infrastructure that doesn't support network attachments. On those VMs, attaching or detaching a network returns 422 `VIRTUAL_NETWORK_ATTACHMENT_UNSUPPORTED` and leaves the VM unchanged.\n"
  },
  {
    "name": "virtual-machines-lock-virtual-machine",
    "description": "Lock virtual machine\n\nLocks the virtual machine. A locked virtual machine cannot be deleted or modified and no actions can be performed on it."
  },
  {
    "name": "virtual-machines-unlock-virtual-machine",
    "description": "Unlock virtual machine\n\nUnlocks the virtual machine. A locked virtual machine cannot be deleted or modified and no actions can be performed on it."
  },
  {
    "name": "virtual-machine-backups-list-for-virtual-machine",
    "description": "List a VM's backups\n\nLists the backups of the given Virtual Machine.\n"
  },
  {
    "name": "virtual-machine-backups-create-for-virtual-machine",
    "description": "Create VM backup\n\nTriggers a backup of the given Virtual Machine.\n"
  },
  {
    "name": "virtual-machine-backups-list",
    "description": "List all VM backups\n\nLists every backup that belongs to the authenticated team.\n"
  },
  {
    "name": "virtual-machine-backups-create",
    "description": "Create VM backup (top-level)\n\nTriggers a backup of the Virtual Machine referenced in the body.\n"
  },
  {
    "name": "virtual-machine-backups-get",
    "description": "Get VM backup"
  },
  {
    "name": "virtual-machine-backups-delete",
    "description": "Delete VM backup\n\nArchives and deletes a Virtual Machine backup. Work runs asynchronously and returns 202 Accepted. Only `Ready` or `Failed` backups can be deleted, and not while a restore from the backup is in progress.\n"
  },
  {
    "name": "virtual-machine-restores-list-for-virtual-6f5",
    "description": "List a backup's restores\n\nLists the restores created from the given backup.\n"
  },
  {
    "name": "virtual-machine-restores-create-for-virtual-e98",
    "description": "Create VM restore\n\nRestores a backup into a new Virtual Machine. Optionally accepts a `name` for the restored VM and a target `site` slug to restore into another region.\n"
  },
  {
    "name": "virtual-machine-restores-list-for-backup",
    "description": "List a backup's restores (top-level backup path)\n\nLists the restores created from the given backup, reached via the top-level backup path.\n"
  },
  {
    "name": "virtual-machine-restores-list",
    "description": "List all VM restores\n\nLists every restore that belongs to the authenticated team.\n"
  },
  {
    "name": "virtual-machine-restores-create",
    "description": "Create VM restore (flat)\n\nRestores the backup referenced in the body into a new Virtual Machine. Optionally accepts a `name` for the restored VM and a target `site` slug to restore into another region.\n"
  },
  {
    "name": "virtual-machine-restores-get",
    "description": "Get VM restore"
  },
  {
    "name": "private-networks-list",
    "description": "List VLANs\n\nLists virtual networks assigned to a project\n"
  },
  {
    "name": "private-networks-create",
    "description": "Create VLAN\n\nCreates a new Virtual Network.\n"
  },
  {
    "name": "private-networks-get",
    "description": "Retrieve VLAN\n\nRetrieve a Virtual Network.\n"
  },
  {
    "name": "private-networks-update",
    "description": "Update VLAN\n\nUpdate a Virtual Network.\n"
  },
  {
    "name": "private-networks-list-assignments",
    "description": "List VLAN assignments\n\nReturns a list of all servers assigned to virtual networks.\n"
  },
  {
    "name": "private-networks-assign",
    "description": "Assign VLAN"
  },
  {
    "name": "private-networks-delete-assignment",
    "description": "Delete VLAN assignment\n\nAllow you to remove a Virtual Network assignment.\n"
  },
  {
    "name": "virtual-networks-delete",
    "description": "Delete VLAN\n\nDelete virtual network\n"
  },
  {
    "name": "managed-databases-show-managed-database-metrics",
    "description": "Show managed database metrics"
  },
  {
    "name": "managed-databases-list-managed-databases",
    "description": "List managed databases"
  },
  {
    "name": "managed-databases-create-managed-database",
    "description": "Create a managed database\n\nManaged Databases is in maintenance mode: new databases can no longer be created. This endpoint only accepts restores, which require `recovery.sourceDatabaseName` pointing to an existing database in the project."
  },
  {
    "name": "managed-databases-show-managed-database",
    "description": "Show a managed database"
  },
  {
    "name": "managed-databases-destroy-managed-database",
    "description": "Destroy a managed database"
  },
  {
    "name": "managed-databases-update-managed-database",
    "description": "Update a managed database"
  },
  {
    "name": "managed-databases-list-managed-database-backups",
    "description": "List managed database backups"
  }
];
