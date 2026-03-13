// Trees

// Trees power:
// 	•	file systems
// 	•	databases
// 	•	search engines
// 	•	compilers
// 	•	AI decision systems

// the most important type is binary tree

// This is where algorithms like:
// 	•	Depth First Search (DFS)
// 	•	Breadth First Search (BFS)
// 	•	Binary Search Tree

        A
       / \
      B   C
     / \   \
    D   E   F

//  This structure is called a tree.

// Important Terms

// the root is the top node in a tree. In this case, A is the root.
// B is parent of D and E A node that has children.

// D and E are children of B Nodes connected below a parent. are called children. D and E are siblings because they share the same parent, B.

// Nodes with no children. are called leaves. D, E, and F are leaves.

// Binary tree 
// Rule of binary tree is each node has at most 2 children 

        10
       /  \
      5    15
     / \     \
    2   7     20
//  left child and right child 

// binary tree code 
class Node {
   constructor(value) {
      this.value = value;
      this.left = null;
      this.right = null;
   }
}

// each node stores :
// value
// left child
// right child

// lets build a small tree 
let root = new Node(10);

root.left = new Node(5);
root.right = new Node(15);

root.left.left = new Node(2);
root.left.right = new Node(7);

root.right.right = new Node (20)

// output : 
        10
       /  \
      5    15
     / \     \
    2   7     20

// Tree Traversal    

// Three main types:

Inorder:
Left → Root → Right
Preorder:
Root → Left → Right
Postorder:
Left → Right → Root

// Inorder Traversal of the above tree would be: 2, 5, 7, 10, 15, 20
// Preorder Traversal of the above tree would be: 10, 5, 2, 7, 15, 20
// Postorder Traversal of the above tree would be: 2, 7, 5, 20, 15, 10


// try with new example 
// tree: 
      10
     /  \
    5   15

inorder traversal: 5, 10, 15    
preorder traversal: 10, 5, 15
postorder traversal: 5, 15, 10

// Inorder Traversal Code
function inorder(node) {
   if (node === null)  {
      return 
         inorder(node.left)
         console.log(node.value)
         inorder(node.right)
      
   }
}

// Tree traversal visits each node once.
// Time Complexity: O(n)

// Trees combine many things you’ve already learned:
// 	•	Recursion
// 	•	Stacks (call stack)
// 	•	Queues (for BFS)

// For a Binary Search Tree (BST): Inorder traversal → always produces sorted order

        10
       /  \
      5    15
     / \     \
    2   7     20

// inorder result is 2, 5, 7, 10, 15, 20
// Sorted numbers.

        8
       / \
      3   10
     / \
    1   6

//  What is the Preorder traversal?
// rule : Preorder = Root → Left → Right
// Preorder traversal : 8,3,1,6,10

// Preorder traversal is used in:

// • copying trees
// • saving tree structure (serialization)
// • expression trees
// • building new trees

// Example usage:
// Save a folder structure
// Clone a tree

// preorder code 

function preorder(node) {
   if (node === null) return 

   console.log(node.value)// Root
   preorder(node.left) // Left
   preorder(node.right) // Right
}

        8
       / \
      3   10
     / \
    1   6

// What is the Postorder traversal?
// Left → Right → Root

// Postorder traversal: 1,6,3,10,8

// Postorder traversal is used in:

// • Deleting a tree (children first, then parent)
// • Evaluating expression trees
// • Memory cleanup

function postorder(node) {
  if (node === null) return;

  postorder(node.left);
  postorder(node.right);
  console.log(node.value);
}

O(n)