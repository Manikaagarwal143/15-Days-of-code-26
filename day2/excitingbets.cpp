#include <bits/stdc++.h>
using namespace std;
int main() {
    int t;
    cin >> t;
    while(t--) {
       long long a , b , small;
        cin>>a>>b;
        if(a==b)
        cout<<0<< " "<<0;
        else
        {
        long long diff =a-b;
        if(diff<0){
        small = a;
        diff=-diff;}
        else 
        small=b;
        long long  k = ceil((double) small/diff);
            long long  r = floor((double) small/diff);
            cout<<diff<<" ";
        cout<<min(abs(r*diff - small ),  abs(k*diff - small));
             
        }
        cout<<endl;
    }
    return 0;
}
