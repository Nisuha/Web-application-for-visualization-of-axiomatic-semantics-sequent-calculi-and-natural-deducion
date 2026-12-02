export function allNodes(proof) {
    let nodes = [];
    let collect = (node) => {
        nodes.push(node);
        node.premises.forEach(collect);
    };
    if (proof && proof.root) {
        collect(proof.root);
    }
    return nodes.sort((a, b) => a.id - b.id);
}

export function revealedAt(proof, step) {
    if (!proof || !proof.order) {
        return [];
    }
    return step > proof.order.length ? proof.order : proof.order.slice(0, Math.max(step - 1, 0));
}

export function findNode(proof, id) {
    return allNodes(proof).find((node) => node.id === id) || null;
}
