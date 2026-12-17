package pharmacare.dao;

import java.sql.SQLException;

/**
 * Handles medicine update (UPDATE) persistence logic.
 */
public class MedicineUpdateHandler {

    public int updatePriceAndStock(int id, double price, int stock) throws SQLException {
        return JdbcTemplateHelper.executeUpdate(MedicineQueries.UPDATE_PRICE_AND_STOCK, ps -> {
            ps.setDouble(1, price);
            ps.setInt(2, stock);
            ps.setInt(3, id);
        });
    }
}
