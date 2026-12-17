package pharmacare.dao;

import java.util.List;
import pharmacare.Medicine;

/**
 * Contract for Medicine data access operations.
 */
public interface MedicineRepository {

    void addMedicine(Medicine medicine);

    List<Medicine> getAllMedicines();

    Medicine findMedicineById(int id);

    void showMedicines();

    void updateMedicine(int id, double price, int stock);

    void deleteMedicine(int id);
}
