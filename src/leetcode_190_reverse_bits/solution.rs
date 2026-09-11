impl Solution {
    pub fn reverse_bits(n: i32) -> i32 {
        let mut result: i32 = 0;
        let mut n = n;
        let mut count = 0;
        while count < 32 {
            let b = n & 1;
            result = (result << 1) | b;
            n = n >> 1;
            count += 1;
        }
        result
    }
}

struct Solution;

fn main() {
    for i in [43261596, 2147483644] {
        println!("{}", Solution::reverse_bits(i));
    }
}
