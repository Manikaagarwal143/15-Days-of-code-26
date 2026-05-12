#include <bits/stdc++.h>
using namespace std;

int main() {
    int t;
    cin >> t;
    while(t--) {
        int n;
        cin>>n;
        vector<int>v(n);
        for(int i=0;i<n;i++){
            cin>>v[i];
        }
        int freq0=0 , freq1=0;
        for(int i=0;i<n;i++){
            if(v[i]==0)
            freq0++;
            if(v[i]==1)
            freq1++;
        }
        cout<<(2*freq0)*freq1;
        cout<<endl;
    }
    return 0;
}