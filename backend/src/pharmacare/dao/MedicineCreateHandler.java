package pharmacare.dao;

import java.sql.SQLException;
import pharmacare.Medicine;

/**
 * Handles medicine creation (INSERT) persistence logic.
 */
public class MedicineCreateHandler {

    public int insert(Medicine medicine) throws SQLException {
        return JdbcTemplateHelper.executeUpdate(MedicineQueries.INSERT_MEDICINE, ps -> {
            ps.setString(1, medicine.getName());
            ps.setString(2, medicine.getBrand());
            ps.setString(3, medicine.getCategory());
            ps.setDouble(4, medicine.getPrice());
            ps.setInt(5, medicine.getStock());
        });
    }
}
