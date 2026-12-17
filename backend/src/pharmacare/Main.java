
package pharmacare;

import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        MedicineDAO dao = new MedicineDAO();

        int choice = -1;

        do {
            System.out.println("\n===== MedFind Medicine Management =====");
            System.out.println("1. Add Medicine");
            System.out.println("2. View Medicines");
            System.out.println("3. Update Medicine Price and Stock");
            System.out.println("4. Delete Medicine");
            System.out.println("0. Exit");

            System.out.print("Enter your choice: ");

            try {
                choice = sc.nextInt();
                sc.nextLine();

                switch (choice) {

                    case 1:
                        System.out.print("Medicine name: ");
                        String name = sc.nextLine();

                        System.out.print("Brand: ");
                        String brand = sc.nextLine();

                        System.out.print("Category: ");
                        String category = sc.nextLine();

                        System.out.print("Price: ");
                        double price = sc.nextDouble();

                        System.out.print("Stock: ");
                        int stock = sc.nextInt();
                        sc.nextLine();

                        if (name.trim().isEmpty() ||
                            brand.trim().isEmpty() ||
                            category.trim().isEmpty() ||
                            price <= 0 || stock < 0) {

                            System.out.println("Invalid medicine details!");
                            break;
                        }

                        dao.addMedicine(
                            new Medicine(name, brand, category, price, stock)
                        );

                        break;

                    case 2:
                        dao.showMedicines();
                        break;

                    case 3:
                        System.out.print("Enter medicine ID: ");
                        int updateId = sc.nextInt();

                        System.out.print("Enter new price: ");
                        double newPrice = sc.nextDouble();

                        System.out.print("Enter new stock: ");
                        int newStock = sc.nextInt();
                        sc.nextLine();

                        if (updateId <= 0 || newPrice <= 0 || newStock < 0) {
                            System.out.println("Invalid update details!");
                            break;
                        }

                        dao.updateMedicine(updateId, newPrice, newStock);
                        break;

                    case 4:
                        System.out.print("Enter medicine ID to delete: ");
                        int deleteId = sc.nextInt();
                        sc.nextLine();

                        if (deleteId <= 0) {
                            System.out.println("Invalid medicine ID!");
                            break;
                        }

                        dao.deleteMedicine(deleteId);
                        break;

                    case 0:
                        System.out.println("MedFind backend closed.");
                        break;

                    default:
                        System.out.println("Invalid choice. Try again.");
                }

            } catch (java.util.InputMismatchException e) {
                System.out.println("Invalid input! Please enter the correct data type.");
                sc.nextLine();
            }

        } while (choice != 0);

        sc.close();
    }
}
