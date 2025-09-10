var validPath = function(n, edges, source, destination) {
    let graph = Array.from({length:n}, ()=>[]);
    for (let [u,v] of edges){
        graph[u].push(v);
        graph[v].push(u);
    }

    let visited = new Array(n).fill(false);
    let stack = [source];
    visited[source]=true;

    while(stack.length){
        let node = stack.pop();
        if (node===destination) return true;
        for (let nei of graph[node]){
            if (!visited[nei]){
                visited[nei]=true;
                stack.push(nei);
            }
        }
    }
    return false;
};
