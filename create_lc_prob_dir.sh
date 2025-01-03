#!/bin/zsh

url=$1 # https://leetcode.com/problems/contains-duplicate-ii/...
ext=$2 # js, py, ...

if [[ $url =~ ^https?://leetcode.com/problems/([^/]+) ]]; then
    probName=${match[1]}
    dirPath="src/leetcode_${probName//-/_}"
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
else
    echo "Invalid URL"
fi