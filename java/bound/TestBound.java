package bound;

import java.beans.*;

public class TestBound {
    public static void main(String[] args) {
        BoundPerson p = new BoundPerson();

        p.addPropertyChangeListener(evt -> {
            System.out.println("Name changed from " + evt.getOldValue() + " to " + evt.getNewValue());
        });

        p.setName("Harshit");
        p.setName("Rahul");
    }
}