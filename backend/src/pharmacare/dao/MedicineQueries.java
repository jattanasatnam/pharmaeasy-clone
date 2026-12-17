package pharmacare.dao;

/**
 * Centralized SQL statements for the medicines table.
 */
public final class MedicineQueries {

    public static final String INSERT_MEDICINE =
            "INSERT INTO medicines (name, brand, category, price, stock) VALUES (?, ?, ?, ?, ?)";

    public static final String SELECT_ALL_MEDICINES =
            "SELECT * FROM medicines";

    public static final String SELECT_MEDICINE_BY_ID =
            "SELECT * FROM medicines WHERE id = ?";

    public static final String UPDATE_PRICE_AND_STOCK =
            "UPDATE medicines SET price = ?, stock = ? WHERE id = ?";

    public static final String DELETE_BY_ID =
            "DELETE FROM medicines WHERE id = ?";

    private MedicineQueries() {
    }
}
