impl Solution {
    pub fn add_digits(num: i32) -> i32 {
        let mut result = 0;
        let mut num = num;
        loop {
            while num != 0 {
                result += num % 10;
                num = num / 10;
            }
            if result < 10 {
                return result
            }
            num = result;
            result = 0;
        }
    }
}

struct Solution;

fn main() {
    for i in [38, 0, 123, 9] {
        println!("{}", Solution::add_digits(i));
    }
}