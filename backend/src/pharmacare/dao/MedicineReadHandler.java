package pharmacare.dao;

import java.sql.SQLException;
import java.util.List;
import pharmacare.Medicine;

/**
 * Handles medicine retrieval (SELECT) persistence logic.
 */
public class MedicineReadHandler {

    public List<Medicine> findAll() throws SQLException {
        return JdbcTemplateHelper.executeQueryList(
                MedicineQueries.SELECT_ALL_MEDICINES,
                null,
                MedicineMapper::fromResultSet
        );
    }

    public Medicine findById(int id) throws SQLException {
        return JdbcTemplateHelper.executeQuerySingle(
                MedicineQueries.SELECT_MEDICINE_BY_ID,
                ps -> ps.setInt(1, id),
                MedicineMapper::fromResultSet
        );
    }
}
