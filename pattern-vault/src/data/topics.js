// ─────────────────────────────────────────────────────────────
//  PATTERN VAULT — Complete Striver A2Z Sheet
//  Grouped by underlying algorithmic idea, not just topic name
// ─────────────────────────────────────────────────────────────

export const TOPICS = [

  // ══════════════════════════════════════════════════════════
  //  ARRAYS
  // ══════════════════════════════════════════════════════════
  {
    id: "arrays-easy",
    label: "Arrays", sublabel: "Easy", color: "green",
    insight: "Most easy array problems reduce to one of three ideas: scan once and track something, use two pointers on sorted data, or build a prefix sum. Recognise the bucket and the code writes itself.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Single pass — track a value", misc: false,
        note: "One loop. Maintain a variable (max, flag, counter) and update it as you scan. No extra space needed.",
        template:
`int largestElement(vector<int>& arr) {
    int maxi = arr[0];
    for (int i = 1; i < arr.size(); i++)
        if (arr[i] > maxi) maxi = arr[i];
    return maxi;
}
// Same skeleton: 2nd largest, check sorted,
// max consecutive ones, linear search —
// just change what you track & update condition.`,
        qs: [
          { n: "Largest element in array",            d: "easy", src: "GFG"    },
          { n: "Second largest element",               d: "easy", src: "GFG"    },
          { n: "Check if array is sorted",             d: "easy", src: "GFG"    },
          { n: "Check if array is sorted (rotated)",   d: "easy", src: "GFG"    },
          { n: "Max consecutive ones",                 d: "easy", src: "LC 485" },
          { n: "Linear search",                        d: "easy", src: "GFG"    },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Two pointers on sorted array", misc: false,
        note: "Two pointers on sorted input. Advance the pointer pointing to the smaller element. O(n) time, O(1) space.",
        template:
`// Remove duplicates in-place
int removeDuplicates(vector<int>& arr) {
    int j = 0;
    for (int i = 1; i < arr.size(); i++)
        if (arr[i] != arr[j]) arr[++j] = arr[i];
    return j + 1;
}
// Union of two sorted arrays: same idea —
// two pointers i,j, pick smaller, skip dupes.`,
        qs: [
          { n: "Remove duplicates from sorted array", d: "easy", src: "LC 26" },
          { n: "Union of two sorted arrays",          d: "easy", src: "GFG"   },
        ],
      },
      {
        id: "p3", label: "Part 3", subtitle: "Prefix sum / sliding window", misc: false,
        note: "Both find longest subarray with sum k. Positives only → sliding window. With negatives → prefix sum + hashmap.",
        template:
`// Positives only — sliding window
int longestPos(vector<int>& a, int k) {
    int l=0, sum=0, ans=0;
    for (int r=0; r<a.size(); r++) {
        sum += a[r];
        while (sum > k) sum -= a[l++];
        if (sum == k) ans = max(ans, r-l+1);
    }
    return ans;
}
// With negatives — prefix sum + hashmap
int longest(vector<int>& a, int k) {
    unordered_map<int,int> mp;
    int sum=0, ans=0;
    for (int i=0; i<a.size(); i++) {
        sum += a[i];
        if (sum==k) ans = i+1;
        if (mp.count(sum-k)) ans = max(ans, i-mp[sum-k]);
        if (!mp.count(sum)) mp[sum] = i;
    }
    return ans;
}`,
        qs: [
          { n: "Longest subarray with sum k (positives)", d: "easy",   src: "GFG" },
          { n: "Longest subarray with sum k",             d: "medium", src: "GFG" },
        ],
      },
      {
        id: "pm", label: "Misc", subtitle: "Miscellaneous — unique logic each", misc: true,
        note: "Four problems with distinct tricks that don't share a pattern.",
        qs: [
          { n: "Left rotate array by k places",      d: "easy", src: "GFG",    trick: "Reversal algo: reverse full, then [0..k-1], then [k..n-1]" },
          { n: "Move zeroes to end",                 d: "easy", src: "LC 283", trick: "Two pointer: j = insert pos, swap non-zero arr[i] with arr[j]" },
          { n: "Find missing number",                d: "easy", src: "LC 268", trick: "Expected sum n(n+1)/2 minus actual — or XOR 1..n with array" },
          { n: "Find the number that appears once",  d: "easy", src: "LC 136", trick: "XOR all elements — duplicates cancel, single survives" },
        ],
      },
    ],
  },

  {
    id: "arrays-medium",
    label: "Arrays", sublabel: "Medium", color: "orange",
    insight: "Medium array problems revolve around four ideas: in-place partitioning, Kadane's running-max for subarrays, hashing for count/find queries, and matrix traversal. Spot the bucket first.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Partition / rearrange in-place", misc: false,
        note: "Dutch National Flag uses 3 pointers (lo, mid, hi). Rearrange by sign fills even indices with positives, odd with negatives.",
        template:
`// Dutch National Flag — Sort 0s 1s 2s
void sort012(vector<int>& a) {
    int lo=0, mid=0, hi=a.size()-1;
    while (mid <= hi) {
        if      (a[mid]==0) swap(a[lo++], a[mid++]);
        else if (a[mid]==1) mid++;
        else                swap(a[mid],  a[hi--]);
    }
}`,
        qs: [
          { n: "Sort array of 0s 1s and 2s",      d: "medium", src: "LC 75"   },
          { n: "Rearrange array elements by sign", d: "medium", src: "LC 2149" },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Kadane's algorithm family", misc: false,
        note: "Track a running sum, reset when negative, record best. Stock Buy & Sell is Kadane's on the diff array.",
        template:
`int maxSubarray(vector<int>& a) {
    int cur=0, best=INT_MIN;
    for (int x : a) {
        cur += x;
        best = max(best, cur);
        if (cur < 0) cur = 0; // reset
    }
    return best;
}
// Stock: build diff[i]=a[i]-a[i-1], run Kadane on diff.`,
        qs: [
          { n: "Kadane's algorithm",                       d: "medium", src: "LC 53"  },
          { n: "Print subarray with maximum subarray sum", d: "medium", src: "GFG"    },
          { n: "Stock buy and sell",                       d: "medium", src: "LC 121" },
        ],
      },
      {
        id: "p3", label: "Part 3", subtitle: "Hashing — count and find", misc: false,
        note: "Hashmap answers 'have I seen X before?' in O(1). Two Sum: value→index. Count subarrays: prefixSum→count. Longest consecutive: set + linear scan.",
        template:
`// Two Sum
vector<int> twoSum(vector<int>& a, int t) {
    unordered_map<int,int> mp;
    for (int i=0; i<a.size(); i++) {
        if (mp.count(t-a[i])) return {mp[t-a[i]], i};
        mp[a[i]] = i;
    }
    return {};
}
// Count subarrays sum k: store prefix freq, add mp[sum-k].`,
        qs: [
          { n: "Two sum",                        d: "easy",   src: "LC 1"   },
          { n: "Count subarrays with given sum", d: "medium", src: "LC 560" },
          { n: "Longest consecutive sequence",   d: "medium", src: "LC 128" },
        ],
      },
      {
        id: "p4", label: "Part 4", subtitle: "Matrix traversal patterns", misc: false,
        note: "Set Zeroes: use first row/col as flags. Rotate 90°: transpose then reverse rows. Spiral: shrink 4 boundaries inward.",
        template:
`// Rotate matrix 90° clockwise
void rotate(vector<vector<int>>& m) {
    int n = m.size();
    for (int i=0; i<n; i++)           // transpose
        for (int j=i+1; j<n; j++)
            swap(m[i][j], m[j][i]);
    for (int i=0; i<n; i++)           // reverse rows
        reverse(m[i].begin(), m[i].end());
}`,
        qs: [
          { n: "Set matrix zeroes",           d: "medium", src: "LC 73" },
          { n: "Rotate matrix by 90 degrees", d: "medium", src: "LC 48" },
          { n: "Print matrix in spiral",      d: "medium", src: "LC 54" },
        ],
      },
      {
        id: "pm", label: "Misc", subtitle: "Miscellaneous — unique logic each", misc: true,
        note: "Three problems with distinct approaches.",
        qs: [
          { n: "Next permutation",    d: "medium", src: "LC 31",  trick: "Find rightmost dip, swap with next greater element, reverse suffix" },
          { n: "Leaders in an array", d: "medium", src: "GFG",    trick: "Scan right-to-left, track running max — leader if > all to its right" },
          { n: "Majority element I",  d: "easy",   src: "LC 169", trick: "Boyer-Moore voting: candidate + counter, counter 0 → new candidate" },
        ],
      },
    ],
  },

  {
    id: "arrays-hard",
    label: "Arrays", sublabel: "Hard", color: "coral",
    insight: "Hard array problems combine multiple ideas: prefix sums for range queries, merge-sort for inversions, and careful two/three-pointer logic. The key is recognising which simpler pattern is hidden inside.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Prefix sum tricks", misc: false,
        note: "All three use prefix sums to answer range queries in O(1) after O(n) preprocessing. Pascal's triangle is also prefix-sum based.",
        template:
`// Subarray sum equals k — prefix + hashmap
int subarraySum(vector<int>& a, int k) {
    unordered_map<int,int> mp; mp[0]=1;
    int sum=0, cnt=0;
    for (int x : a) {
        sum += x;
        cnt += mp[sum-k];
        mp[sum]++;
    }
    return cnt;
}`,
        qs: [
          { n: "Pascal's triangle",              d: "easy",   src: "LC 118" },
          { n: "Majority element II (n/3)",       d: "medium", src: "LC 229" },
          { n: "3 sum",                           d: "medium", src: "LC 15"  },
          { n: "4 sum",                           d: "medium", src: "LC 18"  },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Merge sort based", misc: false,
        note: "Count inversions and reverse pairs both use modified merge sort — count during the merge step when left > right.",
        template:
`// Count inversions via merge sort
long long mergeCount(vector<int>& a, int l, int r) {
    if (l >= r) return 0;
    int mid = (l+r)/2;
    long long cnt = mergeCount(a,l,mid) + mergeCount(a,mid+1,r);
    // merge step: count pairs where a[i] > a[j]
    vector<int> tmp;
    int i=l, j=mid+1;
    while (i<=mid && j<=r) {
        if (a[i] <= a[j]) tmp.push_back(a[i++]);
        else { cnt += (mid-i+1); tmp.push_back(a[j++]); }
    }
    // ... fill remaining, copy back
    return cnt;
}`,
        qs: [
          { n: "Count inversions in array", d: "hard", src: "GFG"    },
          { n: "Reverse pairs",             d: "hard", src: "LC 493" },
        ],
      },
      {
        id: "pm", label: "Misc", subtitle: "Miscellaneous — unique logic each", misc: true,
        note: "Each uses a distinct advanced trick.",
        qs: [
          { n: "Merge overlapping intervals",       d: "medium", src: "LC 56",  trick: "Sort by start, merge if cur.start <= prev.end" },
          { n: "Merge two sorted arrays without extra space", d: "hard", src: "LC 88", trick: "Gap algorithm or use last slot of arr1" },
          { n: "Missing and repeating number",      d: "medium", src: "GFG",    trick: "XOR pairs or math: sum & sum-of-squares equations" },
          { n: "Maximum product subarray",          d: "medium", src: "LC 152", trick: "Track both max and min (negatives flip sign)" },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  BINARY SEARCH
  // ══════════════════════════════════════════════════════════
  {
    id: "bs-1d",
    label: "Binary Search", sublabel: "1D Arrays", color: "blue",
    insight: "Binary search isn't just 'find a value' — it's 'eliminate half the search space every step'. Key question: which half can I safely discard? The answer to that is your entire solution.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Classic binary search", misc: false,
        note: "Standard template — lo/hi/mid, decide which half to discard based on comparison.",
        template:
`int binarySearch(vector<int>& a, int t) {
    int lo=0, hi=a.size()-1;
    while (lo <= hi) {
        int mid = lo + (hi-lo)/2;
        if      (a[mid] == t) return mid;
        else if (a[mid] <  t) lo = mid+1;
        else                  hi = mid-1;
    }
    return -1;
}
// Always use lo+(hi-lo)/2 to avoid overflow.`,
        qs: [
          { n: "Binary search",                     d: "easy",   src: "LC 704" },
          { n: "Lower bound",                        d: "easy",   src: "LC 35"  },
          { n: "Upper bound",                        d: "easy",   src: "GFG"    },
          { n: "Search insert position",             d: "easy",   src: "LC 35"  },
          { n: "Floor and ceil in sorted array",     d: "easy",   src: "GFG"    },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "BS on rotated / special arrays", misc: false,
        note: "One half is always sorted in a rotated array — check which, then decide which half has your target.",
        template:
`int searchRotated(vector<int>& a, int t) {
    int lo=0, hi=a.size()-1;
    while (lo <= hi) {
        int mid = lo + (hi-lo)/2;
        if (a[mid]==t) return mid;
        if (a[lo] <= a[mid]) {           // left half sorted
            if (a[lo]<=t && t<a[mid]) hi=mid-1;
            else                      lo=mid+1;
        } else {                         // right half sorted
            if (a[mid]<t && t<=a[hi]) lo=mid+1;
            else                      hi=mid-1;
        }
    }
    return -1;
}`,
        qs: [
          { n: "Search in rotated sorted array I",  d: "medium", src: "LC 33"  },
          { n: "Search in rotated sorted array II", d: "medium", src: "LC 81"  },
          { n: "Find minimum in rotated sorted array", d: "medium", src: "LC 153" },
          { n: "Find how many times array is rotated", d: "easy", src: "GFG"   },
          { n: "Single element in sorted array",    d: "medium", src: "LC 540" },
          { n: "Find peak element",                 d: "medium", src: "LC 162" },
        ],
      },
      {
        id: "p3", label: "Part 3", subtitle: "BS on answer space", misc: false,
        note: "Binary search the answer itself (not array index). Define isFeasible(mid) — can we achieve this value? Monotonic feasibility means BS works.",
        template:
`bool isFeasible(vector<int>& a, int k, int mid) {
    int pieces=1, cur=0;
    for (int x : a) {
        if (cur+x > mid) { pieces++; cur=x; }
        else cur += x;
    }
    return pieces <= k;
}
int solve(vector<int>& a, int k) {
    int lo=*max_element(a.begin(),a.end());
    int hi=accumulate(a.begin(),a.end(),0);
    int ans=hi;
    while (lo<=hi) {
        int mid=lo+(hi-lo)/2;
        if (isFeasible(a,k,mid)) { ans=mid; hi=mid-1; }
        else lo=mid+1;
    }
    return ans;
}`,
        qs: [
          { n: "Koko eating bananas",              d: "medium", src: "LC 875"  },
          { n: "Minimum days to make bouquets",    d: "medium", src: "LC 1482" },
          { n: "Find the smallest divisor",        d: "medium", src: "LC 1283" },
          { n: "Capacity to ship packages in D days", d: "medium", src: "LC 1011" },
          { n: "Aggressive cows",                  d: "medium", src: "SPOJ"    },
          { n: "Book allocation problem",          d: "medium", src: "GFG"     },
          { n: "Painter's partition",              d: "medium", src: "GFG"     },
          { n: "Split array largest sum",          d: "hard",   src: "LC 410"  },
          { n: "Minimize max distance to gas station", d: "hard", src: "LC 774" },
          { n: "Median of two sorted arrays",      d: "hard",   src: "LC 4"    },
          { n: "Kth element of two sorted arrays", d: "medium", src: "GFG"     },
        ],
      },
    ],
  },

  {
    id: "bs-2d",
    label: "Binary Search", sublabel: "2D Arrays", color: "blue",
    insight: "Matrix binary search flattens the 2D index to 1D (row = mid/cols, col = mid%cols) or exploits the sorted-row-and-column property to eliminate a row or column each step.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Flatten matrix to 1D BS", misc: false,
        note: "Treat m×n matrix as a 1D array of size m*n. mid = mid/n rows, mid%n cols.",
        template:
`bool searchMatrix(vector<vector<int>>& m, int t) {
    int rows=m.size(), cols=m[0].size();
    int lo=0, hi=rows*cols-1;
    while (lo<=hi) {
        int mid=lo+(hi-lo)/2;
        int val=m[mid/cols][mid%cols];
        if      (val==t) return true;
        else if (val< t) lo=mid+1;
        else             hi=mid-1;
    }
    return false;
}`,
        qs: [
          { n: "Search a 2D matrix",   d: "medium", src: "LC 74"  },
          { n: "Search a 2D matrix II", d: "medium", src: "LC 240" },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Row/col elimination", misc: false,
        note: "Start at top-right corner. If value > target, move left. If value < target, move down. Eliminates one row or column each step.",
        qs: [
          { n: "Find peak element in 2D matrix",  d: "hard",   src: "LC 1901" },
          { n: "Median in row wise sorted matrix", d: "hard",   src: "GFG"    },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  STRINGS
  // ══════════════════════════════════════════════════════════
  {
    id: "strings-basic",
    label: "Strings", sublabel: "Basic", color: "teal",
    insight: "Basic string problems are mostly careful simulation — iterate, compare, build. Know your language's string API. Palindrome and anagram checks are the two most common patterns.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Palindrome & reverse", misc: false,
        note: "Two pointers from both ends. Check chars match. Reverse is the same idea — swap while l < r.",
        template:
`bool isPalindrome(string s) {
    int l=0, r=s.size()-1;
    while (l < r) {
        if (s[l++] != s[r--]) return false;
    }
    return true;
}`,
        qs: [
          { n: "Reverse words in a string",     d: "medium", src: "LC 151" },
          { n: "Largest odd number in string",  d: "easy",   src: "LC 1903"},
          { n: "Longest common prefix",         d: "easy",   src: "LC 14"  },
          { n: "Isomorphic strings",            d: "easy",   src: "LC 205" },
          { n: "Check if string is rotation",   d: "easy",   src: "LC 796" },
          { n: "Check if strings are anagrams", d: "easy",   src: "LC 242" },
        ],
      },
    ],
  },

  {
    id: "strings-medium",
    label: "Strings", sublabel: "Medium", color: "teal",
    insight: "Medium string problems use hashing for frequency counting, sorting for anagram grouping, and clever single-pass tricks. KMP and Z-algorithm are the two patterns worth memorising.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Sorting / grouping", misc: false,
        note: "Sort the string (or chars) to create a canonical key. Two strings with the same sorted form are anagrams.",
        qs: [
          { n: "Sort characters by frequency",  d: "medium", src: "LC 451" },
          { n: "Maximum nesting depth of parentheses", d: "easy", src: "LC 1614" },
          { n: "Roman to integer",              d: "easy",   src: "LC 13"  },
          { n: "Integer to roman",              d: "medium", src: "LC 12"  },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Pattern matching (KMP / Z)", misc: false,
        note: "KMP builds a failure function to avoid re-comparing characters. Time O(n+m). Z-algorithm solves the same in a different way.",
        template:
`// KMP — find pattern in text
vector<int> buildLPS(string p) {
    int n=p.size(); vector<int> lps(n,0);
    for (int i=1,len=0; i<n; ) {
        if (p[i]==p[len]) lps[i++]=++len;
        else if (len) len=lps[len-1];
        else lps[i++]=0;
    }
    return lps;
}`,
        qs: [
          { n: "String to integer (atoi)",       d: "medium", src: "LC 8"   },
          { n: "Count and say",                  d: "medium", src: "LC 38"  },
          { n: "Implement ATOI / STRSTR",        d: "medium", src: "GFG"    },
          { n: "Minimum chars to add for palindrome", d: "hard", src: "GFG" },
          { n: "Longest palindrome in string",   d: "medium", src: "LC 5"   },
          { n: "Sum of beauty of all substrings", d: "medium", src: "LC 1781"},
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  LINKED LIST
  // ══════════════════════════════════════════════════════════
  {
    id: "ll-basic",
    label: "Linked List", sublabel: "Basic", color: "purple",
    insight: "Linked list problems use two building blocks: pointer manipulation (reverse, connect nodes) and the two-pointer (slow/fast) trick for middle, cycle, and nth-from-end problems.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Pointer manipulation", misc: false,
        note: "Reverse: track prev, curr, next and re-wire. Insert/delete: find the predecessor and adjust its next.",
        template:
`ListNode* reverseList(ListNode* head) {
    ListNode *prev=nullptr, *curr=head;
    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
        qs: [
          { n: "Introduction to linked list",     d: "easy",   src: "GFG"     },
          { n: "Inserting a node in linked list",  d: "easy",   src: "GFG"     },
          { n: "Deleting a node in linked list",   d: "easy",   src: "LC 237"  },
          { n: "Reverse a linked list",            d: "easy",   src: "LC 206"  },
          { n: "Middle of linked list",            d: "easy",   src: "LC 876"  },
          { n: "Merge two sorted linked lists",    d: "easy",   src: "LC 21"   },
          { n: "Delete Nth node from end",         d: "medium", src: "LC 19"   },
          { n: "Add one to a number (LL)",         d: "medium", src: "GFG"     },
          { n: "Sort linked list",                 d: "medium", src: "LC 148"  },
          { n: "Delete all occurrences of key",    d: "medium", src: "LC 82"   },
          { n: "Remove duplicates from sorted LL", d: "easy",   src: "LC 83"   },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Slow & fast pointer", misc: false,
        note: "Fast moves 2x, slow moves 1x. When fast reaches end, slow is at middle. Cycle detection: they meet inside the cycle.",
        template:
`// Detect cycle — Floyd's algorithm
bool hasCycle(ListNode* head) {
    ListNode *slow=head, *fast=head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}
// Find start of cycle: after meeting, reset slow to head,
// move both one step — they meet at cycle start.`,
        qs: [
          { n: "Detect cycle in linked list",       d: "medium", src: "LC 141" },
          { n: "Find start of cycle in linked list", d: "medium", src: "LC 142" },
          { n: "Find length of loop",               d: "easy",   src: "GFG"    },
          { n: "Check if LL is palindrome",         d: "medium", src: "LC 234" },
          { n: "Segregate odd-even nodes",          d: "medium", src: "LC 328" },
          { n: "Remove Nth node from end (fast-slow)", d: "medium", src: "LC 19" },
        ],
      },
    ],
  },

  {
    id: "ll-hard",
    label: "Linked List", sublabel: "Hard", color: "pink",
    insight: "Hard LL problems combine reversal, merging, and pointer tricks — often in the same problem. Flattening or copying with random pointers requires careful ordering of operations.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Reversal in groups", misc: false,
        note: "Reverse k nodes at a time, reconnect groups. Track the tail of each reversed group to attach the next group.",
        qs: [
          { n: "Reverse LL in groups of k",        d: "hard",   src: "LC 25"  },
          { n: "Rotate linked list by k places",   d: "medium", src: "LC 61"  },
        ],
      },
      {
        id: "pm", label: "Misc", subtitle: "Miscellaneous", misc: true,
        qs: [
          { n: "Flattening a linked list",         d: "hard",   src: "GFG",    trick: "Merge sort approach — merge two sorted lists recursively" },
          { n: "Copy list with random pointer",    d: "hard",   src: "LC 138", trick: "Interleave clone nodes, set random, then separate" },
          { n: "Find intersection of two LLs",     d: "easy",   src: "LC 160", trick: "Two pointers: switch heads at null — they meet at intersection" },
          { n: "Add two numbers as LL",            d: "medium", src: "LC 2",   trick: "Simulate addition with carry, dummy head technique" },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  RECURSION & BACKTRACKING
  // ══════════════════════════════════════════════════════════
  {
    id: "recursion",
    label: "Recursion", sublabel: "& Backtracking", color: "amber",
    insight: "Recursion = trust the function to solve the smaller version. Backtracking = try a choice, recurse, undo the choice. The undo step is what distinguishes backtracking from plain recursion.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Generate all subsets / combinations", misc: false,
        note: "At each index, two choices: include or exclude. Recursion tree has 2^n leaves. Template is the same for subsets, combinations, subsequences.",
        template:
`void solve(vector<int>& a, int i, vector<int>& cur,
           vector<vector<int>>& res) {
    if (i == a.size()) { res.push_back(cur); return; }
    cur.push_back(a[i]);  solve(a, i+1, cur, res); // include
    cur.pop_back();        solve(a, i+1, cur, res); // exclude
}`,
        qs: [
          { n: "Generate all subsets (power set)", d: "medium", src: "LC 78"  },
          { n: "Generate all subsets with duplicates", d: "medium", src: "LC 90" },
          { n: "Combination sum I",                d: "medium", src: "LC 39"  },
          { n: "Combination sum II",               d: "medium", src: "LC 40"  },
          { n: "Combination sum III",              d: "medium", src: "LC 216" },
          { n: "Subset sum I",                     d: "medium", src: "GFG"    },
          { n: "Subset sum II",                    d: "medium", src: "GFG"    },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Generate all permutations", misc: false,
        note: "Swap element into position, recurse, swap back. Or use a visited array. Both give n! leaves.",
        template:
`void permute(vector<int>& a, int start, vector<vector<int>>& res) {
    if (start == a.size()) { res.push_back(a); return; }
    for (int i=start; i<a.size(); i++) {
        swap(a[start], a[i]);
        permute(a, start+1, res);
        swap(a[start], a[i]); // undo
    }
}`,
        qs: [
          { n: "Print all permutations",           d: "medium", src: "LC 46"  },
          { n: "Print all permutations (with duplicates)", d: "medium", src: "LC 47" },
        ],
      },
      {
        id: "p3", label: "Part 3", subtitle: "Hard backtracking problems", misc: false,
        note: "N-Queens, Sudoku, M-coloring — all follow the same pattern: place a valid choice, recurse, undo. Pruning is what makes them efficient.",
        qs: [
          { n: "N Queens",                         d: "hard",   src: "LC 51"  },
          { n: "Sudoku solver",                    d: "hard",   src: "LC 37"  },
          { n: "M-coloring problem",               d: "medium", src: "GFG"    },
          { n: "Rat in a maze",                    d: "medium", src: "GFG"    },
          { n: "Word search",                      d: "medium", src: "LC 79"  },
          { n: "Palindrome partitioning",          d: "medium", src: "LC 131" },
          { n: "K-th permutation sequence",        d: "hard",   src: "LC 60"  },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  BIT MANIPULATION
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-manip",
    label: "Bit Manipulation", sublabel: "", color: "pink",
    insight: "XOR is self-inverse (a^a=0, a^0=a), AND extracts bits, OR sets bits, left/right shift multiplies/divides by powers of 2. These four operations solve most bit problems.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "XOR tricks", misc: false,
        note: "XOR cancels pairs. Single number: XOR all. Two singles: XOR all → use rightmost set bit to split into two groups.",
        template:
`// Single number (one appears once, rest twice)
int singleNumber(vector<int>& a) {
    int x=0; for (int v:a) x^=v; return x;
}
// Two singles:
pair<int,int> twoSingles(vector<int>& a) {
    int x=0; for (int v:a) x^=v;   // x = a^b
    int bit = x & (-x);              // rightmost set bit
    int a_=0; for (int v:a) if(v&bit) a_^=v;
    return {a_, x^a_};
}`,
        qs: [
          { n: "Single number I",                  d: "easy",   src: "LC 136" },
          { n: "Single number II",                 d: "medium", src: "LC 137" },
          { n: "Single number III",                d: "medium", src: "LC 260" },
          { n: "XOR of numbers in range",          d: "easy",   src: "GFG"    },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Bit counting / checking", misc: false,
        note: "n & (n-1) clears the lowest set bit — use to count set bits. n & (-n) isolates the lowest set bit.",
        template:
`int countSetBits(int n) {
    int cnt=0;
    while (n) { n &= (n-1); cnt++; } // clear lowest set bit
    return cnt;
}
// Check power of 2: n>0 && (n & (n-1)) == 0`,
        qs: [
          { n: "Count set bits",                   d: "easy",   src: "LC 191" },
          { n: "Check power of 2",                 d: "easy",   src: "LC 231" },
          { n: "Minimum bit flips to convert",     d: "easy",   src: "LC 2220"},
          { n: "Power set using bits",             d: "medium", src: "LC 78"  },
          { n: "Find the two numbers appearing odd times", d: "medium", src: "GFG" },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  STACK & QUEUE
  // ══════════════════════════════════════════════════════════
  {
    id: "stack-queue",
    label: "Stack & Queue", sublabel: "", color: "coral",
    insight: "Stack = LIFO, useful when you need to undo or look back. Monotonic stack finds next greater/smaller in O(n). Queue = FIFO, BFS backbone. Deque gives O(1) at both ends for sliding window max.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Stack implementation & basics", misc: false,
        note: "Implement stack with array or LL. Min stack: maintain a second stack that tracks the current min.",
        qs: [
          { n: "Implement stack using arrays",     d: "easy",   src: "GFG"    },
          { n: "Implement queue using arrays",     d: "easy",   src: "GFG"    },
          { n: "Implement stack using queue",      d: "easy",   src: "LC 225" },
          { n: "Implement queue using stack",      d: "easy",   src: "LC 232" },
          { n: "Min stack",                        d: "medium", src: "LC 155" },
          { n: "Valid parentheses",                d: "easy",   src: "LC 20"  },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Monotonic stack", misc: false,
        note: "Stack stays sorted — pop when invariant breaks. Each element pushed and popped at most once → O(n). Direction matters: right-to-left for 'next greater to right'.",
        template:
`vector<int> nextGreater(vector<int>& a) {
    int n=a.size(); vector<int> res(n,-1);
    stack<int> st;
    for (int i=n-1; i>=0; i--) {
        while (!st.empty() && a[st.top()] <= a[i]) st.pop();
        if (!st.empty()) res[i] = a[st.top()];
        st.push(i);
    }
    return res;
}`,
        qs: [
          { n: "Next greater element I",           d: "easy",   src: "LC 496" },
          { n: "Next greater element II (circular)", d: "medium", src: "LC 503"},
          { n: "Number of greater elements to right", d: "medium", src: "GFG" },
          { n: "Trapping rainwater",               d: "hard",   src: "LC 42"  },
          { n: "Sum of subarray minimums",         d: "medium", src: "LC 907" },
          { n: "Asteroid collision",               d: "medium", src: "LC 735" },
          { n: "Remove k digits",                  d: "medium", src: "LC 402" },
          { n: "132 pattern",                      d: "medium", src: "LC 456" },
          { n: "Maximum width ramp",               d: "medium", src: "LC 962" },
          { n: "Largest rectangle in histogram",   d: "hard",   src: "LC 84"  },
          { n: "Maximal rectangle",                d: "hard",   src: "LC 85"  },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  SLIDING WINDOW & TWO POINTERS
  // ══════════════════════════════════════════════════════════
  {
    id: "sliding-window",
    label: "Sliding Window", sublabel: "& Two Pointers", color: "teal",
    insight: "Expand right greedily, shrink left when constraint breaks. Key question: what makes the window invalid? That's your shrink condition. Two pointers is the sorted-array version of the same idea.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Fixed window size", misc: false,
        note: "Window is always exactly k elements. Slide by removing leftmost and adding rightmost.",
        qs: [
          { n: "Max sum subarray of size k",       d: "easy",   src: "GFG"    },
          { n: "First negative in every window",   d: "easy",   src: "GFG"    },
          { n: "Count distinct in every window",   d: "medium", src: "GFG"    },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Variable window", misc: false,
        note: "Window size changes. Expand right, shrink left when invalid. Track state in a hashmap or counter.",
        template:
`int longestWithout(string s) {
    unordered_map<char,int> freq;
    int l=0, ans=0;
    for (int r=0; r<s.size(); r++) {
        freq[s[r]]++;
        while (freq[s[r]] > 1)   // window invalid
            freq[s[l++]]--;
        ans = max(ans, r-l+1);
    }
    return ans;
}`,
        qs: [
          { n: "Longest substring without repeating chars", d: "medium", src: "LC 3"    },
          { n: "Max consecutive ones III",         d: "medium", src: "LC 1004" },
          { n: "Fruit into baskets",               d: "medium", src: "LC 904"  },
          { n: "Longest repeating character replacement", d: "medium", src: "LC 424" },
          { n: "Binary subarray with sum",         d: "medium", src: "LC 930"  },
          { n: "Count subarrays with k distinct",  d: "hard",   src: "LC 992"  },
          { n: "Minimum window substring",         d: "hard",   src: "LC 76"   },
          { n: "Minimum window subsequence",       d: "hard",   src: "LC 727"  },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  HEAPS
  // ══════════════════════════════════════════════════════════
  {
    id: "heaps",
    label: "Heaps", sublabel: "", color: "amber",
    insight: "Heap = O(log n) insert/extract. For 'top K' problems: min-heap of size k (pop when > k). For median: two heaps — max-heap for lower half, min-heap for upper half.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Top K pattern", misc: false,
        note: "Maintain a min-heap of size k. If new element > heap top, pop and push. After processing all, heap contains top k largest.",
        template:
`vector<int> topK(vector<int>& a, int k) {
    priority_queue<int, vector<int>, greater<int>> pq; // min-heap
    for (int x : a) {
        pq.push(x);
        if (pq.size() > k) pq.pop();
    }
    vector<int> res;
    while (!pq.empty()) { res.push_back(pq.top()); pq.pop(); }
    return res;
}`,
        qs: [
          { n: "Kth largest element in array",     d: "medium", src: "LC 215" },
          { n: "Kth smallest element",             d: "medium", src: "LC 703" },
          { n: "Top k frequent elements",          d: "medium", src: "LC 347" },
          { n: "Sort k sorted array",              d: "medium", src: "GFG"    },
          { n: "K closest points to origin",       d: "medium", src: "LC 973" },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Two heaps (median pattern)", misc: false,
        note: "Lower half in max-heap, upper half in min-heap. Balance sizes after each insert. Median = top of one or average of both.",
        template:
`// Find median from data stream
priority_queue<int> lo;                        // max-heap
priority_queue<int,vector<int>,greater<int>> hi; // min-heap
void addNum(int n) {
    lo.push(n);
    hi.push(lo.top()); lo.pop();
    if (hi.size() > lo.size()) { lo.push(hi.top()); hi.pop(); }
}
double getMedian() {
    return lo.size() > hi.size() ? lo.top() : (lo.top()+hi.top())/2.0;
}`,
        qs: [
          { n: "Find median from data stream",     d: "hard",   src: "LC 295" },
          { n: "Sliding window maximum",           d: "hard",   src: "LC 239" },
          { n: "Merge k sorted lists",             d: "hard",   src: "LC 23"  },
          { n: "Task scheduler",                   d: "medium", src: "LC 621" },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  GREEDY
  // ══════════════════════════════════════════════════════════
  {
    id: "greedy",
    label: "Greedy", sublabel: "", color: "green",
    insight: "Greedy: make the locally optimal choice at each step. Before coding, prove that the greedy choice never leads to a worse global solution — usually via exchange argument.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Interval / scheduling greedy", misc: false,
        note: "Sort by end time. Greedily pick intervals that don't overlap. Same pattern underlies activity selection, meeting rooms, and job scheduling.",
        template:
`// Non-overlapping intervals — remove minimum
int eraseOverlapIntervals(vector<vector<int>>& a) {
    sort(a.begin(), a.end(), [](auto& x, auto& y){ return x[1]<y[1]; });
    int cnt=0, end=INT_MIN;
    for (auto& v : a) {
        if (v[0] >= end) end = v[1];
        else cnt++;
    }
    return cnt;
}`,
        qs: [
          { n: "N meetings in one room",           d: "easy",   src: "GFG"    },
          { n: "Minimum platforms",                d: "medium", src: "GFG"    },
          { n: "Job sequencing problem",           d: "medium", src: "GFG"    },
          { n: "Fractional knapsack",              d: "medium", src: "GFG"    },
          { n: "Minimum number of coins",          d: "easy",   src: "GFG"    },
          { n: "Non-overlapping intervals",        d: "medium", src: "LC 435" },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "String / array greedy", misc: false,
        note: "Assign largest values to largest positions or smallest costs first. Greedy works when subproblem choices are independent.",
        qs: [
          { n: "Candy",                            d: "hard",   src: "LC 135" },
          { n: "Insert interval",                  d: "medium", src: "LC 57"  },
          { n: "Jump game I",                      d: "medium", src: "LC 55"  },
          { n: "Jump game II",                     d: "medium", src: "LC 45"  },
          { n: "Lemonade change",                  d: "easy",   src: "LC 860" },
          { n: "Valid parenthesis string",         d: "medium", src: "LC 678" },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  BINARY TREES
  // ══════════════════════════════════════════════════════════
  {
    id: "trees-traversal",
    label: "Binary Trees", sublabel: "Traversals", color: "green",
    insight: "Every tree problem is a traversal in disguise. Pick your order: preorder (root first) for construction/path problems, postorder (children first) for height/diameter, inorder for BST sorted order, level-order for BFS problems.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "DFS traversals", misc: false,
        note: "Inorder: left→root→right. Preorder: root→left→right. Postorder: left→right→root. Iterative versions use an explicit stack.",
        template:
`// All three in one recursive pattern
void dfs(TreeNode* node) {
    if (!node) return;
    // preorder: process(node) here
    dfs(node->left);
    // inorder: process(node) here
    dfs(node->right);
    // postorder: process(node) here
}`,
        qs: [
          { n: "Inorder traversal",                d: "easy",   src: "LC 94"  },
          { n: "Preorder traversal",               d: "easy",   src: "LC 144" },
          { n: "Postorder traversal",              d: "easy",   src: "LC 145" },
          { n: "Inorder iterative",                d: "medium", src: "LC 94"  },
          { n: "Preorder iterative",               d: "medium", src: "LC 144" },
          { n: "Postorder iterative",              d: "hard",   src: "LC 145" },
          { n: "All three traversals in one stack", d: "hard",  src: "GFG"    },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "BFS / Level order", misc: false,
        note: "Level order uses a queue. Process level by level — track size at start of each level to know where it ends.",
        template:
`vector<vector<int>> levelOrder(TreeNode* root) {
    if (!root) return {};
    queue<TreeNode*> q; q.push(root);
    vector<vector<int>> res;
    while (!q.empty()) {
        int sz = q.size(); vector<int> level;
        for (int i=0; i<sz; i++) {
            auto node = q.front(); q.pop();
            level.push_back(node->val);
            if (node->left)  q.push(node->left);
            if (node->right) q.push(node->right);
        }
        res.push_back(level);
    }
    return res;
}`,
        qs: [
          { n: "Level order traversal",            d: "medium", src: "LC 102" },
          { n: "Zigzag / spiral level order",      d: "medium", src: "LC 103" },
          { n: "Left view of binary tree",         d: "easy",   src: "GFG"    },
          { n: "Right view of binary tree",        d: "medium", src: "LC 199" },
          { n: "Top view of binary tree",          d: "medium", src: "GFG"    },
          { n: "Bottom view of binary tree",       d: "medium", src: "GFG"    },
          { n: "Vertical order traversal",         d: "hard",   src: "LC 987" },
        ],
      },
    ],
  },

  {
    id: "trees-medium",
    label: "Binary Trees", sublabel: "Medium/Hard", color: "orange",
    insight: "Medium tree problems: think postorder — solve left subtree, solve right subtree, combine. Diameter, height, LCA — all follow this pattern. Path problems need careful tracking of what you return vs what you update globally.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Height / diameter (postorder combine)", misc: false,
        note: "Return height from each node. At each node, compute answer using left+right height, update global max.",
        template:
`int maxDiameter = 0;
int height(TreeNode* node) {
    if (!node) return 0;
    int lh = height(node->left);
    int rh = height(node->right);
    maxDiameter = max(maxDiameter, lh+rh); // update answer
    return 1 + max(lh, rh);                // return height
}
// Same pattern works for: balanced check, max path sum.`,
        qs: [
          { n: "Height of binary tree",            d: "easy",   src: "LC 104" },
          { n: "Diameter of binary tree",          d: "easy",   src: "LC 543" },
          { n: "Check if binary tree is balanced", d: "easy",   src: "LC 110" },
          { n: "Maximum path sum",                 d: "hard",   src: "LC 124" },
          { n: "Identical trees",                  d: "easy",   src: "LC 100" },
          { n: "Symmetric tree",                   d: "easy",   src: "LC 101" },
          { n: "Flatten BT to linked list",        d: "medium", src: "LC 114" },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "LCA and path problems", misc: false,
        note: "LCA: if both nodes are on different sides, current node is LCA. If same side, recurse that side.",
        template:
`TreeNode* lca(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root==p || root==q) return root;
    TreeNode* l = lca(root->left, p, q);
    TreeNode* r = lca(root->right, p, q);
    if (l && r) return root; // p,q on different sides
    return l ? l : r;
}`,
        qs: [
          { n: "Lowest common ancestor of BT",     d: "medium", src: "LC 236" },
          { n: "Root to node path",                d: "medium", src: "GFG"    },
          { n: "All nodes at distance k",          d: "medium", src: "LC 863" },
          { n: "Minimum time to burn tree",        d: "hard",   src: "GFG"    },
          { n: "Count complete tree nodes",        d: "medium", src: "LC 222" },
          { n: "Construct BT from preorder and inorder", d: "medium", src: "LC 105" },
          { n: "Construct BT from postorder and inorder", d: "medium", src: "LC 106" },
          { n: "Serialize and deserialize BT",     d: "hard",   src: "LC 297" },
          { n: "Morris inorder traversal",         d: "medium", src: "LC 94"  },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  BST
  // ══════════════════════════════════════════════════════════
  {
    id: "bst",
    label: "BST", sublabel: "", color: "teal",
    insight: "BST property: left < root < right. Inorder traversal gives sorted order. Search, insert, delete are all O(h). Exploit the property to discard half the tree at each step.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Search and insert", misc: false,
        note: "At each node, compare with target. Go left if smaller, right if larger. Insert at the null position you reach.",
        template:
`TreeNode* search(TreeNode* root, int val) {
    if (!root || root->val==val) return root;
    return val < root->val ? search(root->left, val)
                           : search(root->right, val);
}`,
        qs: [
          { n: "Search in BST",                    d: "easy",   src: "LC 700" },
          { n: "Insert into BST",                  d: "medium", src: "LC 701" },
          { n: "Delete node in BST",               d: "medium", src: "LC 450" },
          { n: "Floor in BST",                     d: "medium", src: "GFG"    },
          { n: "Ceil in BST",                      d: "medium", src: "GFG"    },
          { n: "Kth smallest element in BST",      d: "medium", src: "LC 230" },
          { n: "Kth largest element in BST",       d: "medium", src: "GFG"    },
          { n: "Validate BST",                     d: "medium", src: "LC 98"  },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "BST construction and advanced", misc: false,
        qs: [
          { n: "LCA of BST",                       d: "medium", src: "LC 235" },
          { n: "Construct BST from preorder",      d: "medium", src: "LC 1008"},
          { n: "Inorder successor in BST",         d: "medium", src: "LC 285" },
          { n: "BST iterator",                     d: "medium", src: "LC 173" },
          { n: "Two sum in BST",                   d: "easy",   src: "LC 653" },
          { n: "Recover BST",                      d: "hard",   src: "LC 99"  },
          { n: "Largest BST in binary tree",       d: "hard",   src: "GFG"    },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  GRAPHS
  // ══════════════════════════════════════════════════════════
  {
    id: "graphs-traversal",
    label: "Graphs", sublabel: "BFS & DFS", color: "blue",
    insight: "BFS = level order, shortest path in unweighted graphs. DFS = go deep before wide, used for connectivity, cycle detection, topological sort. Both visit each node once — O(V+E).",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "BFS pattern", misc: false,
        note: "Queue-based. Mark visited before pushing. BFS finds shortest path in unweighted graphs automatically.",
        template:
`void bfs(int src, vector<vector<int>>& adj, int V) {
    vector<bool> vis(V, false);
    queue<int> q;
    vis[src]=true; q.push(src);
    while (!q.empty()) {
        int node = q.front(); q.pop();
        for (int nb : adj[node])
            if (!vis[nb]) { vis[nb]=true; q.push(nb); }
    }
}`,
        qs: [
          { n: "BFS of graph",                     d: "easy",   src: "GFG"    },
          { n: "Word ladder I",                    d: "hard",   src: "LC 127" },
          { n: "Word ladder II",                   d: "hard",   src: "LC 126" },
          { n: "Rotting oranges",                  d: "medium", src: "LC 994" },
          { n: "Nearest distance from gate (01 BFS)", d: "medium", src: "GFG" },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "DFS pattern", misc: false,
        note: "Stack-based (or recursive). DFS finds connected components, detects cycles, and is the basis for topological sort.",
        template:
`void dfs(int node, vector<vector<int>>& adj, vector<bool>& vis) {
    vis[node] = true;
    for (int nb : adj[node])
        if (!vis[nb]) dfs(nb, adj, vis);
}`,
        qs: [
          { n: "DFS of graph",                     d: "easy",   src: "GFG"    },
          { n: "Number of provinces",              d: "medium", src: "LC 547" },
          { n: "Number of islands",                d: "medium", src: "LC 200" },
          { n: "Flood fill",                       d: "easy",   src: "LC 733" },
          { n: "Surrounded regions",               d: "medium", src: "LC 130" },
          { n: "Number of enclaves",               d: "medium", src: "LC 1020"},
          { n: "Cycle detection in undirected graph (BFS)", d: "medium", src: "GFG" },
          { n: "Cycle detection in undirected graph (DFS)", d: "medium", src: "GFG" },
          { n: "Bipartite check BFS",              d: "medium", src: "LC 785" },
          { n: "Bipartite check DFS",              d: "medium", src: "LC 785" },
          { n: "Cycle detection in directed graph", d: "medium", src: "GFG"   },
        ],
      },
    ],
  },

  {
    id: "graphs-topo-shortest",
    label: "Graphs", sublabel: "Topo & Shortest Path", color: "purple",
    insight: "Topological sort: DFS finish order reversed (or Kahn's BFS with in-degree). Shortest path: BFS for unweighted, Dijkstra for non-negative weights, Bellman-Ford for negative edges.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Topological sort", misc: false,
        note: "Kahn's: in-degree array, queue of 0-in-degree nodes, BFS. DFS: push to stack after all neighbours visited. Both give topological order.",
        template:
`// Kahn's algorithm (BFS)
vector<int> topoSort(int V, vector<vector<int>>& adj) {
    vector<int> indeg(V,0);
    for (int u=0; u<V; u++) for (int v:adj[u]) indeg[v]++;
    queue<int> q;
    for (int i=0; i<V; i++) if(!indeg[i]) q.push(i);
    vector<int> res;
    while (!q.empty()) {
        int u=q.front(); q.pop(); res.push_back(u);
        for (int v:adj[u]) if(--indeg[v]==0) q.push(v);
    }
    return res;
}`,
        qs: [
          { n: "Topological sort (DFS)",            d: "medium", src: "GFG"    },
          { n: "Topological sort (Kahn's BFS)",     d: "medium", src: "GFG"    },
          { n: "Cycle detection in directed (Kahn's)", d: "medium", src: "GFG" },
          { n: "Course schedule I",                 d: "medium", src: "LC 207" },
          { n: "Course schedule II",                d: "medium", src: "LC 210" },
          { n: "Find eventual safe states",         d: "medium", src: "LC 802" },
          { n: "Alien dictionary",                  d: "hard",   src: "LC 269" },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Shortest path algorithms", misc: false,
        note: "Dijkstra: min-heap of (dist, node), relax edges. Bellman-Ford: relax all edges V-1 times, check V-th for negative cycle.",
        template:
`// Dijkstra
vector<int> dijkstra(int src, vector<vector<pair<int,int>>>& adj, int V) {
    vector<int> dist(V, INT_MAX); dist[src]=0;
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v,w] : adj[u])
            if (dist[u]+w < dist[v]) { dist[v]=dist[u]+w; pq.push({dist[v],v}); }
    }
    return dist;
}`,
        qs: [
          { n: "Shortest path in directed acyclic graph", d: "medium", src: "GFG" },
          { n: "Shortest path in undirected graph",  d: "easy",   src: "GFG"   },
          { n: "Dijkstra algorithm",                 d: "medium", src: "GFG"   },
          { n: "Bellman Ford algorithm",             d: "medium", src: "GFG"   },
          { n: "Floyd Warshall algorithm",           d: "medium", src: "GFG"   },
          { n: "City with smallest number of neighbours", d: "medium", src: "LC 1334" },
          { n: "Network delay time",                 d: "medium", src: "LC 743" },
          { n: "Minimum multiplications to reach end", d: "medium", src: "GFG" },
          { n: "Number of ways to arrive at destination", d: "medium", src: "LC 1976" },
        ],
      },
      {
        id: "p3", label: "Part 3", subtitle: "Minimum spanning tree (DSU)", misc: false,
        note: "Prim's: grow MST greedily using a min-heap. Kruskal's: sort edges, union-find to avoid cycles. DSU also solves dynamic connectivity problems.",
        template:
`// Union-Find with path compression + union by rank
struct DSU {
    vector<int> par, rank_;
    DSU(int n): par(n), rank_(n,0) { iota(par.begin(),par.end(),0); }
    int find(int x) { return par[x]==x ? x : par[x]=find(par[x]); }
    bool unite(int x, int y) {
        x=find(x); y=find(y); if(x==y) return false;
        if(rank_[x]<rank_[y]) swap(x,y);
        par[y]=x; if(rank_[x]==rank_[y]) rank_[x]++;
        return true;
    }
};`,
        qs: [
          { n: "Minimum spanning tree (Prim's)",    d: "medium", src: "GFG"   },
          { n: "Minimum spanning tree (Kruskal's)", d: "medium", src: "GFG"   },
          { n: "Number of operations to make network connected", d: "medium", src: "LC 1319" },
          { n: "Most stones removed",              d: "medium", src: "LC 947" },
          { n: "Accounts merge",                   d: "medium", src: "LC 721" },
          { n: "Number of islands II (online)",    d: "hard",   src: "LC 305" },
          { n: "Making a large island",            d: "hard",   src: "LC 827" },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  DYNAMIC PROGRAMMING
  // ══════════════════════════════════════════════════════════
  {
    id: "dp-1d",
    label: "Dynamic Programming", sublabel: "1D", color: "purple",
    insight: "DP = recursion + memoization. Start with the recursive solution, add a cache, then convert to tabulation bottom-up. 1D DP: dp[i] depends only on dp[i-1] and dp[i-2].",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Fibonacci-style (dp[i] from dp[i-1])", misc: false,
        note: "Classic: dp[i] = dp[i-1] + dp[i-2]. Can reduce to O(1) space using two variables.",
        template:
`// Climbing stairs
int climbStairs(int n) {
    if (n<=2) return n;
    int a=1, b=2;
    for (int i=3; i<=n; i++) { int c=a+b; a=b; b=c; }
    return b;
}
// House robber: dp[i] = max(dp[i-1], dp[i-2] + arr[i])`,
        qs: [
          { n: "Climbing stairs",                  d: "easy",   src: "LC 70"  },
          { n: "Frog jump",                        d: "easy",   src: "GFG"    },
          { n: "Frog jump with k distances",       d: "medium", src: "GFG"    },
          { n: "Maximum sum of non-adjacent",      d: "medium", src: "GFG"    },
          { n: "House robber",                     d: "medium", src: "LC 198" },
          { n: "House robber II (circular)",       d: "medium", src: "LC 213" },
        ],
      },
    ],
  },

  {
    id: "dp-2d",
    label: "Dynamic Programming", sublabel: "2D / Grids", color: "purple",
    insight: "2D DP: dp[i][j] usually depends on dp[i-1][j], dp[i][j-1], or dp[i-1][j-1]. Grid paths, LCS, and edit distance all fit this shape.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Grid paths (count / min cost)", misc: false,
        note: "dp[i][j] = ways/cost to reach cell (i,j). Usually dp[i][j] = dp[i-1][j] + dp[i][j-1]. Obstacles set those cells to 0.",
        template:
`int uniquePaths(int m, int n) {
    vector<vector<int>> dp(m, vector<int>(n, 1));
    for (int i=1; i<m; i++)
        for (int j=1; j<n; j++)
            dp[i][j] = dp[i-1][j] + dp[i][j-1];
    return dp[m-1][n-1];
}`,
        qs: [
          { n: "Unique paths",                     d: "medium", src: "LC 62"  },
          { n: "Unique paths II (with obstacles)", d: "medium", src: "LC 63"  },
          { n: "Minimum path sum in grid",         d: "medium", src: "LC 64"  },
          { n: "Minimum path sum in triangle",     d: "medium", src: "LC 120" },
          { n: "Minimum falling path sum",         d: "medium", src: "LC 931" },
          { n: "3D DP — ninja training",           d: "medium", src: "GFG"    },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "LCS / Edit distance family", misc: false,
        note: "dp[i][j] = answer for first i chars of s1 and first j chars of s2. If s1[i]==s2[j], extend from dp[i-1][j-1]. Otherwise take best of skip.",
        template:
`int lcs(string s1, string s2) {
    int m=s1.size(), n=s2.size();
    vector<vector<int>> dp(m+1, vector<int>(n+1, 0));
    for (int i=1; i<=m; i++)
        for (int j=1; j<=n; j++)
            dp[i][j] = s1[i-1]==s2[j-1] ? dp[i-1][j-1]+1
                                          : max(dp[i-1][j], dp[i][j-1]);
    return dp[m][n];
}`,
        qs: [
          { n: "Longest common subsequence",       d: "medium", src: "LC 1143"},
          { n: "Print LCS",                        d: "medium", src: "GFG"    },
          { n: "Longest common substring",         d: "medium", src: "GFG"    },
          { n: "Shortest common supersequence",    d: "medium", src: "LC 1092"},
          { n: "Edit distance",                    d: "hard",   src: "LC 72"  },
          { n: "Delete operations for two strings", d: "medium", src: "LC 583"},
          { n: "Wildcard matching",                d: "hard",   src: "LC 44"  },
          { n: "Regex matching",                   d: "hard",   src: "LC 10"  },
        ],
      },
    ],
  },

  {
    id: "dp-knapsack",
    label: "Dynamic Programming", sublabel: "Knapsack", color: "purple",
    insight: "Knapsack family: dp[i][w] = best value using first i items with weight limit w. 0/1 knapsack: each item once. Unbounded: reuse items. Subset sum, partition, coin change all fit this shape.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "0/1 Knapsack variants", misc: false,
        note: "Each item used at most once. For each item, choose include (reduce weight) or exclude. Iterate items outer, weight inner.",
        template:
`int knapsack(vector<int>& wt, vector<int>& val, int W) {
    int n=wt.size();
    vector<vector<int>> dp(n+1, vector<int>(W+1, 0));
    for (int i=1; i<=n; i++)
        for (int j=0; j<=W; j++) {
            dp[i][j] = dp[i-1][j];                          // exclude
            if (wt[i-1]<=j)
                dp[i][j] = max(dp[i][j], dp[i-1][j-wt[i-1]]+val[i-1]); // include
        }
    return dp[n][W];
}`,
        qs: [
          { n: "0/1 Knapsack",                     d: "medium", src: "GFG"    },
          { n: "Subset sum problem",               d: "medium", src: "GFG"    },
          { n: "Partition equal subset sum",       d: "medium", src: "LC 416" },
          { n: "Partition into two equal sum subsets", d: "medium", src: "GFG"},
          { n: "Count subsets with given sum",     d: "medium", src: "GFG"    },
          { n: "Target sum",                       d: "medium", src: "LC 494" },
          { n: "0/1 Knapsack with minimum elements", d: "medium", src: "GFG"  },
        ],
      },
      {
        id: "p2", label: "Part 2", subtitle: "Unbounded knapsack (reuse items)", misc: false,
        note: "Items can be reused. Change dp[i-1] to dp[i] in inner loop (current row, not previous).",
        template:
`// Coin change — minimum coins
int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount+1, INT_MAX);
    dp[0]=0;
    for (int c : coins)
        for (int j=c; j<=amount; j++)
            if (dp[j-c] != INT_MAX)
                dp[j] = min(dp[j], dp[j-c]+1);
    return dp[amount]==INT_MAX ? -1 : dp[amount];
}`,
        qs: [
          { n: "Unbounded knapsack",               d: "medium", src: "GFG"    },
          { n: "Coin change (minimum coins)",      d: "medium", src: "LC 322" },
          { n: "Coin change II (number of ways)",  d: "medium", src: "LC 518" },
          { n: "Rod cutting problem",              d: "medium", src: "GFG"    },
        ],
      },
    ],
  },

  {
    id: "dp-subsequence",
    label: "Dynamic Programming", sublabel: "Subsequences", color: "purple",
    insight: "LIS family: dp[i] = length of longest increasing subsequence ending at i. O(n²) DP or O(n log n) with patience sorting / binary search on a 'tails' array.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "LIS and variants", misc: false,
        note: "dp[i] = 1 + max(dp[j] for j<i where a[j]<a[i]). O(n log n): maintain sorted tails array, binary search for position.",
        template:
`// O(n log n) LIS using patience sorting
int lengthOfLIS(vector<int>& a) {
    vector<int> tails;
    for (int x : a) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}`,
        qs: [
          { n: "Longest increasing subsequence",   d: "medium", src: "LC 300" },
          { n: "Print LIS",                        d: "medium", src: "GFG"    },
          { n: "LIS using binary search",          d: "medium", src: "LC 300" },
          { n: "Largest divisible subset",         d: "medium", src: "LC 368" },
          { n: "Longest bitonic subsequence",      d: "medium", src: "GFG"    },
          { n: "Number of LIS",                    d: "medium", src: "LC 673" },
          { n: "Longest string chain",             d: "medium", src: "LC 1048"},
        ],
      },
    ],
  },

  {
    id: "dp-stock",
    label: "Dynamic Programming", sublabel: "Stocks", color: "amber",
    insight: "Stock problems have a state machine: on each day you're either holding or not holding. Transitions: buy, sell, or rest. Model with dp[day][holding][transactions].",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Stock buy and sell variants", misc: false,
        note: "State: (holding stock?, transactions left). At each day: rest, buy, or sell. Recurrence fills all states.",
        template:
`// Buy and sell stock with cooldown
int maxProfit(vector<int>& a) {
    int n=a.size();
    // dp[i][0]=not holding, dp[i][1]=holding
    vector<array<int,2>> dp(n+2, {0,0});
    for (int i=n-1; i>=0; i--) {
        dp[i][1] = max(-a[i]+dp[i+1][0], dp[i+1][1]); // buy or rest
        dp[i][0] = max( a[i]+dp[i+2][0], dp[i+1][0]); // sell(+cooldown) or rest
    }
    return dp[0][1]; // start not holding? use dp[0][0]
}`,
        qs: [
          { n: "Best time to buy and sell stock I",   d: "easy",   src: "LC 121" },
          { n: "Best time to buy and sell stock II",  d: "medium", src: "LC 122" },
          { n: "Best time to buy and sell stock III", d: "hard",   src: "LC 123" },
          { n: "Best time to buy and sell stock IV",  d: "hard",   src: "LC 188" },
          { n: "Buy and sell with cooldown",          d: "medium", src: "LC 309" },
          { n: "Buy and sell with transaction fee",   d: "medium", src: "LC 714" },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  //  TRIES
  // ══════════════════════════════════════════════════════════
  {
    id: "tries",
    label: "Tries", sublabel: "", color: "teal",
    insight: "Trie (prefix tree): each node has up to 26 children. Insert/search in O(L) where L = word length. XOR trie solves maximum XOR problems by storing bit-by-bit.",
    parts: [
      {
        id: "p1", label: "Part 1", subtitle: "Standard trie operations", misc: false,
        note: "TrieNode has children[26] and isEnd flag. Insert: create nodes along path. Search: traverse, check isEnd. StartsWith: traverse, return true if path exists.",
        template:
`struct TrieNode {
    TrieNode* ch[26] = {};
    bool end = false;
};
struct Trie {
    TrieNode* root = new TrieNode();
    void insert(string s) {
        auto cur = root;
        for (char c : s) {
            if (!cur->ch[c-'a']) cur->ch[c-'a'] = new TrieNode();
            cur = cur->ch[c-'a'];
        }
        cur->end = true;
    }
    bool search(string s) {
        auto cur = root;
        for (char c : s) {
            if (!cur->ch[c-'a']) return false;
            cur = cur->ch[c-'a'];
        }
        return cur->end;
    }
};`,
        qs: [
          { n: "Implement trie (prefix tree)",     d: "medium", src: "LC 208" },
          { n: "Implement trie II (count prefix)", d: "medium", src: "GFG"    },
          { n: "Longest string with all prefixes", d: "medium", src: "GFG"    },
          { n: "Count distinct substrings",        d: "hard",   src: "GFG"    },
          { n: "Maximum XOR with element from array", d: "hard", src: "LC 1707" },
          { n: "Maximum XOR of two numbers",       d: "medium", src: "LC 421" },
        ],
      },
    ],
  },

];
