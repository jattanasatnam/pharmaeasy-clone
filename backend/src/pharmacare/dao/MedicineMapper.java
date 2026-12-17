package pharmacare.dao;

import java.sql.ResultSet;
import java.sql.SQLException;
import pharmacare.Medicine;

/**
 * Maps JDBC ResultSet rows to Medicine domain objects.
 */
public final class MedicineMapper {

    private MedicineMapper() {
    }

    public static Medicine fromResultSet(ResultSet rs) throws SQLException {
        return new Medicine(
                rs.getInt("id"),
                rs.getString("name"),
                rs.getString("brand"),
                rs.getString("category"),
                rs.getDouble("price"),
                rs.getInt("stock")
        );
    }
}
