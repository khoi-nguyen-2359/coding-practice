
impl Solution {
    pub fn reverse_string(s: &mut Vec<char>) {
        let mut i = 0;
        let len = s.len();
        while i < len / 2 {
            let tmp = s[i];
            s[i] = s[len - 1 - i];
            s[len - 1 - i] = tmp;
            i += 1;
        }
    }
}

struct Solution;

fn main() {
    // let inputs = [
    //     vec!['h', 'e', 'l', 'l', 'o'],
    //     vec!['H', 'a', 'n', 'n', 'a', 'h'],
    // ];

    for mut s in [
        vec!['h', 'e', 'l', 'l', 'o'],
        vec!['H', 'a', 'n', 'n', 'a', 'h'],
    ] {
        Solution::reverse_string(&mut s);
        println!("{:?}", s);
    }
}