export function nodesOf(tree) {
    let nodes = [];
    const collect = (node) => {
        nodes.push(node);
        node.premises.forEach(collect);
    };
    collect(tree.root);
    return nodes;
}

export function nodeWithId(tree, id) {
    return nodesOf(tree).find((node) => node.id === id) || null;
}

export function openNodes(tree) {
    return nodesOf(tree).filter((node) => node.rule === null);
}

export function ruledIds(tree) {
    return nodesOf(tree).filter((node) => node.rule !== null).map((node) => node.id);
}

export function isComplete(tree) {
    return openNodes(tree).length === 0;
}

export function withNode(tree, id, change, lastId = tree.lastId) {
    const rebuild = (node) => {
        if (node.id === id) {
            return change(node);
        }
        return { ...node, premises: node.premises.map(rebuild) };
    };
    return { root: rebuild(tree.root), lastId };
}
