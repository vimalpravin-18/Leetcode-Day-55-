var makeConnected = function(n, connections) {
    if (connections.length < n-1) return -1;

    let parent = Array.from({length:n}, (_,i)=>i);

    const find = x => parent[x]===x ? x : (parent[x]=find(parent[x]));
    const union = (a,b) => parent[find(a)] = find(b);

    for (let [u,v] of connections) union(u,v);

    let components = new Set();
    for (let i=0;i<n;i++) components.add(find(i));

    return components.size-1;
};
