#include <vector>
#include <unordered_set>
#include <iostream>
// #include "../TestLoop.h"

using std::vector;
using std::unordered_set;
using std::cout;

inline int flipBit(int num, int k);

/**
 */
class RecursiveSolution {
    public:
        vector<int> grayCode(int n) {
            vector<int> result;
            unordered_set<int> existed;
            result.push_back(0);
            existed.insert(0);
            max = std::pow(2, n);
            cout << "Start max = " << max << "\n";
            findPath(n, 0, existed, result);
            return result;
        }

    private:
        int max;
        bool findPath(int n, int num, unordered_set<int>& existed, vector<int>& result) {
            cout << "Find path " << num << "\n";
            for (int i = 0; i < n; ++i) {
                int next = flipBit(num, i);
                cout << "Next " << next << "\n";
                if (existed.find(next) == existed.end()) {
                    existed.insert(next);
                    result.push_back(next);
                    if (findPath(n, next, existed, result)) {
                        return true;
                    }
                    existed.erase(next);
                    result.pop_back();
                } else if (result.size() == max && next == 0) {
                    cout << "Found";
                    return true;
                }
            }

            return false;
        }
};

class InterativeSolution {
public:
    vector<int> grayCode(int n) {
        vector<int> result = {};
        int last = 2;
        int bitIdx[4] = {-1, 0 , 1, 0};
        for (int i = 2; i <= n; ++i) {
            int k = i;
            bool flag = false;
            do {
                bitIdx[0] = flag ? --k : 2; // choose between k-1,0,1,0 or 2,0,1,0
                for (int j = 0; j < 4; ++j) {
                    last = flipBit(last, bitIdx[j]);
                    result.push_back(last);
                }
            } while (k > 2 && (flag || k - 1 > 2));
        }

        return result;
    }
};

inline int flipBit(int num, int k) {
    int bitk = (num >> k) & 0x1;
    return (num | (0x1 << k)) & ~(bitk << k);
}

int main() {
    InterativeSolution solution;
    for (int i = 2; i < 6; ++i) {
        auto result = solution.grayCode(i);
        for (int j = 0; j < result.size(); ++j) {
            cout << result[j] << " ";
        }
        cout << "\n";
    }
    return 0;
}
