package shapebuilder.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import shapebuilder.Partie;

/* Repository pour accéder à la table Partie dans la base de données */
public interface PartieRepository extends JpaRepository<Partie, Long> {
}