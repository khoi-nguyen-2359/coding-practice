use std::collections::HashSet;
use std::iter::FromIterator;

impl Solution {
    pub fn intersection(nums1: Vec<i32>, nums2: Vec<i32>) -> Vec<i32> {
        let set1 = HashSet::<i32>::from_iter(nums1);
        let set2 = HashSet::<i32>::from_iter(nums2);

        let mut result: HashSet<i32> = HashSet::new();
        for num in set1 {
            if set2.contains(&num) {
                result.insert(num);
            }
        }
        Vec::from_iter(result)
    }
}

struct Solution;

fn main() {
    
    for (nums1, nums2) in [
        (vec![1, 2, 2, 1], vec![2, 2]),
        (vec![4, 9, 5], vec![9, 4, 9, 8, 4]),
    ] {
        let result = Solution::intersection(nums1, nums2);
        println!("{:?}", result);
    }
}