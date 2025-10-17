git init git-merge-demo
cd git-merge-demo

echo "function greet() { return 'Hello'; }" > App.js
git add App.js
git commit -m "Initial commit with greet function"

git checkout -b feature1
echo "function greet() { return 'Hello from Alice'; }" > App.js
git add App.js
git commit -m "Alice updates greet message"

git checkout main
git checkout -b feature2
echo "function greet() { return 'Hello from Bob'; }" > App.js
git add App.js
git commit -m "Bob updates greet message"

git checkout main
git merge feature1 -m "Merge feature1 into main"

git merge feature2

git add App.js
git commit -m "Resolved merge conflict between feature1 and feature2"

git log --oneline --graph --all
