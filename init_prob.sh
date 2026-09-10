#!/bin/zsh

script_name=$0
url=$1 # https://leetcode.com/problems/contains-duplicate-ii/...
num=$2
ext=$3 # js, py, ...

fail() {
    echo "$1"
    echo "Usage: ${script_name} <leetcode-url> <problem-number> <file-extension>"
    exit 1
}

if [[ ! $url =~ ^https?://leetcode.com/problems/([^/]+) ]]; then
    fail "Invalid URL"
fi

if [[ ! $num =~ ^[0-9]+$ ]]; then
    fail "Invalid problem number"
fi

if [[ -z $ext ]]; then
    fail "Invalid file extension"
fi

probName=${match[1]}
dirPath="src/leetcode_${num}_${probName//-/_}"
i=2
fileName="solution.${ext}"
while [[ -e "${dirPath}/${fileName}" ]]
do
    fileName="solution_${i}.${ext}"
    (( i++ ))
done
filePath="${dirPath}/${fileName}"
mkdir -p $dirPath && touch $filePath
echo "Solution file created at: ${filePath}"
