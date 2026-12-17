package pharmacare;

import java.sql.SQLException;
import java.util.Collections;
import java.util.List;
import pharmacare.dao.MedicineConsolePrinter;
import pharmacare.dao.MedicineCreateHandler;
import pharmacare.dao.MedicineDeleteHandler;
import pharmacare.dao.MedicineReadHandler;
import pharmacare.dao.MedicineRepository;
import pharmacare.dao.MedicineUpdateHandler;

/**
 * Modular Data Access Object facade for Medicine entities.
 * Delegates query execution, mapping, and CRUD operations to dedicated modules in pharmacare.dao.
 */
public class MedicineDAO implements MedicineRepository {

    private final MedicineCreateHandler createHandler;
    private final MedicineReadHandler readHandler;
    private final MedicineUpdateHandler updateHandler;
    private final MedicineDeleteHandler deleteHandler;

    public MedicineDAO() {
        this(
                new MedicineCreateHandler(),
                new MedicineReadHandler(),
                new MedicineUpdateHandler(),
                new MedicineDeleteHandler()
        );
    }

    public MedicineDAO(
            MedicineCreateHandler createHandler,
            MedicineReadHandler readHandler,
            MedicineUpdateHandler updateHandler,
            MedicineDeleteHandler deleteHandler
    ) {
        this.createHandler = createHandler;
        this.readHandler = readHandler;
        this.updateHandler = updateHandler;
        this.deleteHandler = deleteHandler;
    }

    @Override
    public void addMedicine(Medicine medicine) {
        try {
            int rows = createHandler.insert(medicine);
            System.out.println(rows + " medicine added successfully.");
        } catch (SQLException e) {
            System.out.println("Error adding medicine: " + e.getMessage());
        }
    }

    @Override
    public List<Medicine> getAllMedicines() {
        try {
            return readHandler.findAll();
        } catch (SQLException e) {
            System.out.println("Error displaying medicines: " + e.getMessage());
            return Collections.emptyList();
        }
    }

    @Override
    public Medicine findMedicineById(int id) {
        try {
            return readHandler.findById(id);
        } catch (SQLException e) {
            System.out.println("Error finding medicine: " + e.getMessage());
            return null;
        }
    }

    @Override
    public void showMedicines() {
        try {
            List<Medicine> medicines = readHandler.findAll();
            MedicineConsolePrinter.printTable(medicines);
        } catch (SQLException e) {
            System.out.println("Error displaying medicines: " + e.getMessage());
        }
    }

    @Override
    public void updateMedicine(int id, double price, int stock) {
        try {
            int rows = updateHandler.updatePriceAndStock(id, price, stock);
            if (rows > 0) {
                System.out.println("Medicine updated successfully.");
            } else {
                System.out.println("Medicine ID not found.");
            }
        } catch (SQLException e) {
            System.out.println("Error updating medicine: " + e.getMessage());
        }
    }

    @Override
    public void deleteMedicine(int id) {
        try {
            int rows = deleteHandler.deleteById(id);
            if (rows > 0) {
                System.out.println("Medicine deleted successfully.");
            } else {
                System.out.println("Medicine ID not found.");
            }
        } catch (SQLException e) {
            System.out.println("Error deleting medicine: " + e.getMessage());
        }
    }
}
