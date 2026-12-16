const createTree = (arr, parent_id = "") => {
    const tree = [];
    arr.forEach(item => {
        if (item.parent_id == parent_id) {
            const newItem = item.toObject ? item.toObject() : { ...item };
            const children = createTree(arr, item._id);
            if (children.length > 0) {
                newItem.children = children;
            }
            tree.push(newItem);
        }
    });
    return tree;
}
module.exports.tree = (arr, parent_id = "") => {
    return createTree(arr, parent_id);
}