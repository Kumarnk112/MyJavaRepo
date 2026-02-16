public class Repo {
    public static void main(String[] args) {
        // Number of rows you want to print
        int rows = 5; 

        // Outer loop for rows
        for (int i = 1; i <= rows; i++) {
            // Inner loop for columns (prints stars in each row)
            // The number of stars increases with each row (1 in the first, 2 in the second, etc.)
            for (int j = 1; j <= i; j++) {
                System.out.print("* "); 
            }
            // Move to the next line after printing all stars in a row
            System.out.println(); 
        }
    }
}