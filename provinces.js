var findCircleNum = function(isConnected) {
    let n = isConnected.length;
    let visited = new Array(n).fill(false);

    const dfs = (i) => {
        for (let j=0;j<n;j++){
            if (isConnected[i][j]===1 && !visited[j]){
                visited[j]=true;
                dfs(j);
            }
        }
    };

    let count=0;
    for (let i=0;i<n;i++){
        if (!visited[i]){
            dfs(i);
            count++;
        }
    }
    return count;
};
