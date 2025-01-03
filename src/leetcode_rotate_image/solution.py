import sys
sys.path.append('/Users/khoinguyen/Repositories/coding-practice/src')
from TestLoop import testLoop
# import TestLoop

class Solution(object):
    def rotate(self, matrix):
        """
        :type matrix: List[List[int]]
        :rtype: None Do not return anything, modify matrix in-place instead.
        """
        dimen = len(matrix)
        for round in range(int(dimen / 2)):
            for i in range(dimen - 1):
                nextR, nextC = i + round, dimen - 1 + round
                carrier = matrix[nextR][nextC]
                # print(f"remember {carrier} at {nextR}, {nextC}")
                # print(f"assign {matrix[round][i + round]} to {nextR}, {nextC}")
                matrix[nextR][nextC] = matrix[round][i + round]

                nextR, nextC = dimen - 1 + round, dimen - 1 - i + round
                carrier2 = matrix[nextR][nextC]
                # print(f"remember {carrier2} at {nextR}, {nextC}")
                # print(f"assign {carrier} to {nextR}, {nextC}")
                matrix[nextR][nextC] = carrier

                nextR, nextC = dimen - i - 1 + round, round
                carrier = matrix[nextR][nextC]
                # print(f"remember {carrier2} at {nextR}, {nextC}")
                # print(f"assign {carrier2} to {nextR}, {nextC}")
                matrix[nextR][nextC] = carrier2

                nextR, nextC = round, i + round
                # print(f"assign {carrier2} to {nextR}, {nextC}")
                matrix[nextR][nextC] = carrier

            dimen = int(dimen / 2)
            # print(matrix)

testLoop(
    [
        [[[1,2,3],[4,5,6],[7,8,9]], [[7,4,1],[8,5,2],[9,6,3]]],
        [[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]], [[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]],
        [[[1,2],[3,4]], [[3,1],[4,2]]],
    ], 
    lambda : Solution().rotate, 
    lambda testcase: testcase[0] == testcase[1]
)