import java.util.*;

public class MoveZeroEnd{

    public static void main(String[] args) {
        int []arr={0,3,0,4,1,0,5};

        int [] res=Move(arr);
        System.out.println(Arrays.toString(res));
    }

    public static int[] Move(int[] arr){
        int pos=0;
        for(int i=0;i<arr.length;i++){

            if(arr[i]!=0){
                int temp=arr[pos];
                arr[pos]=arr[i];
                arr[i]=temp;
                pos++;
                
            }
        }
        return arr;
    }
}