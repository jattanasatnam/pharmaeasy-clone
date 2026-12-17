package pharmacare.dao;

import java.sql.SQLException;

/**
 * Handles medicine deletion (DELETE) persistence logic.
 */
public class MedicineDeleteHandler {

    public int deleteById(int id) throws SQLException {
        return JdbcTemplateHelper.executeUpdate(MedicineQueries.DELETE_BY_ID, ps -> ps.setInt(1, id));
    }
}
