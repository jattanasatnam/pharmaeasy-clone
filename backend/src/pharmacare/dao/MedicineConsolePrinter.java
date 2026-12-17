package pharmacare.dao;

import java.util.List;
import pharmacare.Medicine;

/**
 * Formats and prints Medicine collections for CLI display.
 */
public final class MedicineConsolePrinter {

    private MedicineConsolePrinter() {
    }

    public static void printTable(List<Medicine> medicines) {
        System.out.println("\nID | Name | Brand | Category | Price | Stock");
        System.out.println("---------------------------------------------------------------");
        for (Medicine medicine : medicines) {
            System.out.println(medicine.getId() + " | "
                    + medicine.getName() + " | "
                    + medicine.getBrand() + " | "
                    + medicine.getCategory() + " | "
                    + medicine.getPrice() + " | "
                    + medicine.getStock());
        }
    }
}
