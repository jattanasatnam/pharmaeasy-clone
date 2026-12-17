package pharmacare;

public class Medicine {
    private int id;
    private String name;
    private String brand;
    private String category;
    private double price;
    private int stock;

    public Medicine(int id, String name, String brand, String category, double price, int stock) {
        this.id = id;
        this.name = name;
        this.brand = brand;
        this.category = category;
        this.price = price;
        this.stock = stock;
    }

    public Medicine(String name, String brand, String category, double price, int stock) {
        this.name = name;
        this.brand = brand;
        this.category = category;
        this.price = price;
        this.stock = stock;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getBrand() {
        return brand;
    }

    public String getCategory() {
        return category;
    }

    public double getPrice() {
        return price;
    }

    public int getStock() {
        return stock;
    }
}
